import PgBoss from 'pg-boss'
import { MockupCategory, AspectRatio } from '../types/mockup'

let boss: PgBoss | null = null

export async function getMockupBoss(): Promise<PgBoss> {
  if (!boss) {
    boss = new PgBoss({
      connectionString: process.env.DATABASE_URL!,
      schema: 'public',
      noScheduling: false,
    })
    
    boss.on('error', (error) => {
      console.error('Mockup PgBoss error:', error)
    })

    await boss.start()
  }
  
  return boss
}

export const MOCKUP_QUEUE_NAMES = {
  MOCKUP_GENERATION: 'mockup-generation',
} as const

export interface MockupGenerationJob {
  userId: string
  userName: string
  category: MockupCategory
  aspectRatio: AspectRatio
  prompt: string
  originalImageKey: string // Backblaze key for the uploaded original image
  requestId: string
  metadata?: Record<string, any>
}

export async function addMockupGenerationJob(data: MockupGenerationJob) {
  const boss = await getMockupBoss()
  return await boss.send(MOCKUP_QUEUE_NAMES.MOCKUP_GENERATION, data, {
    retryLimit: 3,
    retryDelay: 30,
    retryBackoff: true,
  })
}

export async function getMockupJobStatus(jobId: string) {
  const boss = await getMockupBoss()
  return await boss.getJobById(jobId)
}
