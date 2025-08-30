import { NextRequest, NextResponse } from 'next/server';
import { mockupService } from '../../../lib/mockup-service';
import { MockupCategory, AspectRatio } from '../../../types/mockup';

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

    // Parse metadata if provided
    let parsedMetadata: Record<string, any> = {};
    if (metadata) {
      try {
        parsedMetadata = JSON.parse(metadata);
      } catch (error) {
        console.warn('Failed to parse metadata:', error);
      }
    }

    // Generate mockup
    const result = await mockupService.generateMockupWithCategory(
      category as MockupCategory,
      aspectRatio as AspectRatio,
      prompt,
      imageBuffer,
      {
        user_id: userId,
        user_name: userName
      },
      parsedMetadata
    );

    if (!result.success) {
      return NextResponse.json(
        { error: result.error_message },
        { status: 500 }
      );
    }

    // Convert image buffer to base64 for response
    const imageBase64 = result.image_bytes?.toString('base64');
    const imageDataUrl = `data:image/png;base64,${imageBase64}`;

    return NextResponse.json({
      success: true,
      job_id: result.job_id,
      image_url: result.image_url,
      image_data: imageDataUrl,
      generator_id: result.generator_id,
      metadata: result.metadata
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
    const categories = mockupService.getAvailableCategories();
    const aspectRatios = mockupService.getAvailableAspectRatios();
    const generatorInfo = mockupService.getGeneratorInfo();

    return NextResponse.json({
      categories,
      aspectRatios,
      generators: generatorInfo
    });
  } catch (error) {
    console.error('Error getting mockup info:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
