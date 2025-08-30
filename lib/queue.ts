import PgBoss from 'pg-boss'

let boss: PgBoss | null = null

export async function getBoss(): Promise<PgBoss> {
  if (!boss) {
    boss = new PgBoss({
      connectionString: process.env.DATABASE_URL!,
      schema: 'public',
      noScheduling: false,
    })
    
    boss.on('error', (error) => {
      console.error('PgBoss error:', error)
    })

    await boss.start()
  }
  
  return boss
}

export const QUEUE_NAMES = {
  IMAGE_GENERATION: 'image-generation',
} as const

export interface ImageGenerationJob {
  userId: string
  prompt: string
  requestId: string
}

export async function addImageGenerationJob(data: ImageGenerationJob) {
  const boss = await getBoss()
  return await boss.send(QUEUE_NAMES.IMAGE_GENERATION, data, {
    retryLimit: 3,
    retryDelay: 30,
    retryBackoff: true,
  })
}