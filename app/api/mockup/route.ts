import { NextRequest, NextResponse } from 'next/server';
import { MockupCategory, AspectRatio } from '../../../types/mockup';
import { addMockupGenerationJob } from '../../../lib/mockup-queue';
import { s3Client, bucketName, publicUrl } from '../../../lib/backblaze';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    // Extract form data
    const category = formData.get('category') as string;
    const aspectRatio = formData.get('aspectRatio') as string;
    const prompt = formData.get('prompt') as string;
    const imageFile = formData.get('image') as File;
    const userId = formData.get('userId') as string;
    const userName = formData.get('userName') as string;
    const metadata = formData.get('metadata') as string;

    // Validate required fields
    if (!category || !aspectRatio || !prompt || !imageFile || !userId || !userName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate category and aspect ratio
    if (!Object.values(MockupCategory).includes(category as MockupCategory)) {
      return NextResponse.json(
        { error: 'Invalid category' },
        { status: 400 }
      );
    }

    if (!Object.values(AspectRatio).includes(aspectRatio as AspectRatio)) {
      return NextResponse.json(
        { error: 'Invalid aspect ratio' },
        { status: 400 }
      );
    }

    // Convert image file to buffer
    const imageBuffer = Buffer.from(await imageFile.arrayBuffer());

    // Upload original image to Backblaze
    const originalImageKey = `original-${uuidv4()}.png`;
    
    const uploadCommand = new PutObjectCommand({
      Bucket: bucketName,
      Key: originalImageKey,
      Body: imageBuffer,
      ContentType: 'image/png',
      ACL: 'public-read',
    });

    await s3Client.send(uploadCommand);

    // Parse metadata if provided
    let parsedMetadata: Record<string, unknown> = {};
    if (metadata) {
      try {
        parsedMetadata = JSON.parse(metadata);
      } catch (error) {
        console.warn('Failed to parse metadata:', error);
      }
    }

    // Generate unique request ID
    const requestId = uuidv4();

    // Add job to mockup generation queue
    const jobId = await addMockupGenerationJob({
      userId,
      userName,
      category: category as MockupCategory,
      aspectRatio: aspectRatio as AspectRatio,
      prompt,
      originalImageKey,
      requestId,
      metadata: parsedMetadata,
    });

    return NextResponse.json({
      success: true,
      job_id: jobId,
      request_id: requestId,
      original_image_url: `${publicUrl}/${originalImageKey}`,
      status: 'queued',
      message: 'Mockup generation job has been queued'
    });

  } catch (error) {
    console.error('Mockup generation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    // Return available categories and aspect ratios
    const categories = Object.values(MockupCategory);
    const aspectRatios = Object.values(AspectRatio);

    return NextResponse.json({
      categories,
      aspectRatios,
      message: 'Mockup generation service is available'
    });
  } catch (error) {
    console.error('Error getting mockup info:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
