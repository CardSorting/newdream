import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { genAI } from "@/lib/genai"
import { s3Client, bucketName } from "@/lib/backblaze"
import { PutObjectCommand } from "@aws-sdk/client-s3"
import { prisma } from "@/lib/prisma"
import { v4 as uuidv4 } from "uuid"

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { prompt } = await request.json()

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
    }

    // Generate images using Google GenAI
    const response = await genAI.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt,
      config: {
        numberOfImages: 4,
      },
    })

    if (!response.generatedImages) {
      return NextResponse.json({ error: "Failed to generate images" }, { status: 500 })
    }

    const uploadedImages = []

    for (const generatedImage of response.generatedImages) {
      if (!generatedImage.image?.imageBytes) {
        continue
      }

      const imgBytes = generatedImage.image.imageBytes
      const buffer = Buffer.from(imgBytes, "base64")

      // Generate unique filename
      const filename = `generated-${uuidv4()}.png`

      // Upload to Backblaze B2
      const uploadCommand = new PutObjectCommand({
        Bucket: bucketName,
        Key: filename,
        Body: buffer,
        ContentType: "image/png",
        ACL: "public-read",
      })

      await s3Client.send(uploadCommand)

      // Construct public URL
      const imageUrl = `https://f003.backblazeb2.com/file/${bucketName}/${filename}`

      // Save to database
      const image = await prisma.image.create({
        data: {
          userId: session.user.id,
          prompt,
          imageUrl,
        },
      })

      uploadedImages.push({
        id: image.id,
        url: imageUrl,
        prompt,
        createdAt: image.createdAt,
      })
    }

    return NextResponse.json({ images: uploadedImages })
  } catch (error) {
    console.error("Error generating images:", error)
    return NextResponse.json({ error: "Failed to generate images" }, { status: 500 })
  }
}
