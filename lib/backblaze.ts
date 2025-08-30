import { S3Client } from "@aws-sdk/client-s3"

export const s3Client = new S3Client({
  region: process.env.B2_REGION!,
  endpoint: process.env.B2_ENDPOINT!,
  credentials: {
    accessKeyId: process.env.B2_KEY_ID!,
    secretAccessKey: process.env.B2_APP_KEY!,
  },
})

export const bucketName = process.env.B2_BUCKET!
export const bucketId = process.env.B2_BUCKET_ID!
export const publicUrl = process.env.B2_PUBLIC_URL!
