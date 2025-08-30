import { S3Client } from "@aws-sdk/client-s3"

export const s3Client = new S3Client({
  region: process.env.BACKBLAZE_REGION!,
  endpoint: `https://s3.${process.env.BACKBLAZE_REGION}.backblazeb2.com`,
  credentials: {
    accessKeyId: process.env.BACKBLAZE_KEY_ID!,
    secretAccessKey: process.env.BACKBLAZE_APPLICATION_KEY!,
  },
})

export const bucketName = process.env.BACKBLAZE_BUCKET_NAME!
