import { NextRequest, NextResponse } from 'next/server';
import { getMockupJobStatus } from '../../../../lib/mockup-queue';
import { prisma } from '../../../../lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ requestId: string }> }
) {
  try {
    const { requestId } = await params;

    if (!requestId) {
      return NextResponse.json(
        { error: 'Request ID is required' },
        { status: 400 }
      );
    }

    // Check if the mockup has been completed by looking in the database
    const mockup = await prisma.mockup.findFirst({
      where: {
        requestId: requestId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    if (mockup) {
      // Mockup has been completed
      return NextResponse.json({
        success: true,
        status: 'completed',
        mockup: {
          id: mockup.id,
          category: mockup.category,
          aspectRatio: mockup.aspectRatio,
          prompt: mockup.prompt,
          originalImageUrl: mockup.originalImageUrl,
          mockupImageUrl: mockup.mockupImageUrl,
          generatorId: mockup.generatorId,
          createdAt: mockup.createdAt,
          metadata: mockup.metadata,
        },
      });
    }

    // Check job status in the queue
    const jobStatus = await getMockupJobStatus(requestId);

    if (!jobStatus) {
      return NextResponse.json({
        success: false,
        status: 'not_found',
        message: 'Job not found',
      });
    }

    // Return job status
    return NextResponse.json({
      success: true,
      status: jobStatus.state,
      job_id: jobStatus.id,
      request_id: requestId,
      message: `Job is ${jobStatus.state}`,
    });

  } catch (error) {
    console.error('Error checking mockup status:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
