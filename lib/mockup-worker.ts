import { getMockupBoss, MOCKUP_QUEUE_NAMES, MockupGenerationJob } from './mockup-queue'
import { mockupService } from './mockup-service'
import { s3Client, bucketName, publicUrl } from './backblaze'
import { GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3'
import { prisma } from './prisma'
import { v4 as uuidv4 } from 'uuid'

export async function startMockupWorker() {
  const boss = await getMockupBoss()
  
  console.log('Starting mockup generation worker...')
  
  await boss.work(MOCKUP_QUEUE_NAMES.MOCKUP_GENERATION, {
    batchSize: 1,
    pollingIntervalSeconds: 30,
  }, async (jobs) => {
    // Process each job in the batch
    for (const job of jobs) {
      const { 
        userId, 
        userName, 
        category, 
        aspectRatio, 
        prompt, 
        originalImageKey, 
        requestId,
        metadata 
      } = job.data as MockupGenerationJob
      
      console.log(`Processing mockup generation job: ${requestId} for user: ${userId}, category: ${category}`)
      
      try {
        // Download the original image from Backblaze
        const getCommand = new GetObjectCommand({
          Bucket: bucketName,
          Key: originalImageKey,
        })
        
        const originalImageResponse = await s3Client.send(getCommand)
        if (!originalImageResponse.Body) {
          throw new Error('Failed to download original image from Backblaze')
        }
        
        const originalImageBuffer = await originalImageResponse.Body.transformToByteArray()
        const buffer = Buffer.from(originalImageBuffer)

        // Generate mockup using the mockup service
        const result = await mockupService.generateMockupWithCategory(
          category,
          aspectRatio,
          prompt,
          buffer,
          {
            user_id: userId,
            user_name: userName
          },
          metadata
        )

        if (!result.success || !result.image_bytes) {
          throw new Error(result.error_message || 'Failed to generate mockup')
        }

        // Upload the generated mockup to Backblaze
        const mockupFilename = `mockup-${uuidv4()}.png`
        
        const uploadCommand = new PutObjectCommand({
          Bucket: bucketName,
          Key: mockupFilename,
          Body: result.image_bytes,
          ContentType: 'image/png',
          ACL: 'public-read',
        })

        await s3Client.send(uploadCommand)

        const mockupUrl = `${publicUrl}/${mockupFilename}`

        // Store the mockup record in the database
        const mockup = await prisma.mockup.create({
          data: {
            userId,
            category,
            aspectRatio,
            prompt,
            originalImageUrl: `${publicUrl}/${originalImageKey}`,
            mockupImageUrl: mockupUrl,
            generatorId: result.generator_id,
            jobId: result.job_id,
            requestId,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            metadata: metadata as any,
          },
        })

        console.log(`Successfully processed mockup job ${requestId}: generated mockup for ${category}`)
        
        return { 
          success: true, 
          mockupId: mockup.id,
          mockupUrl,
          originalImageUrl: `${publicUrl}/${originalImageKey}`,
          category,
          aspectRatio,
          generatorId: result.generator_id,
          requestId 
        }
      } catch (error) {
        console.error(`Failed to process mockup job ${requestId}:`, error)
        throw error
      }
    }
  })
  
  console.log('Mockup generation worker started successfully')
}
