import { getBoss, QUEUE_NAMES, ImageGenerationJob } from './queue'
import { genAI } from './genai'
import { s3Client, bucketName, publicUrl } from './backblaze'
import { PutObjectCommand } from '@aws-sdk/client-s3'
import { prisma } from './prisma'
import { v4 as uuidv4 } from 'uuid'

export async function startWorker() {
  const boss = await getBoss()
  
  console.log('Starting image generation worker...')
  
  await boss.work(QUEUE_NAMES.IMAGE_GENERATION, {
    batchSize: 1,
    pollingIntervalSeconds: 30,
  }, async (jobs) => {
    // Process each job in the batch
    for (const job of jobs) {
      const { userId, prompt, requestId } = job.data as ImageGenerationJob
      
      console.log(`Processing image generation job: ${requestId} for user: ${userId}`)
      
      try {
        const response = await genAI.models.generateImages({
          model: 'imagen-4.0-generate-001',
          prompt,
          config: {
            numberOfImages: 4,
          },
        })

        if (!response.generatedImages) {
          throw new Error('Failed to generate images')
        }

        const uploadedImages = []

        for (const generatedImage of response.generatedImages) {
          if (!generatedImage.image?.imageBytes) {
            continue
          }

          const imgBytes = generatedImage.image.imageBytes
          const buffer = Buffer.from(imgBytes, 'base64')

          const filename = `generated-${uuidv4()}.png`

          const uploadCommand = new PutObjectCommand({
            Bucket: bucketName,
            Key: filename,
            Body: buffer,
            ContentType: 'image/png',
            ACL: 'public-read',
          })

          await s3Client.send(uploadCommand)

          const imageUrl = `${publicUrl}/${filename}`

          const image = await prisma.image.create({
            data: {
              userId,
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

        console.log(`Successfully processed job ${requestId}: generated ${uploadedImages.length} images`)
        
        return { 
          success: true, 
          images: uploadedImages,
          requestId 
        }
      } catch (error) {
        console.error(`Failed to process job ${requestId}:`, error)
        throw error
      }
    }
  })
  
  console.log('Image generation worker started successfully')
}