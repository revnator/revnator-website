/**
 * Copies media files from the production R2 bucket into the dev or qual bucket, so
 * those sites show the same images as production after their database is reset.
 *
 *   npm run media:copy            dry run: lists what would be copied
 *   npm run media:copy -- apply   copies the files
 *
 * Settings come from .env.media-copy in the repo root (git-ignored). See
 * the media:copy section of .env.example for the variables.
 *
 * Safety:
 * - It only reads from the source bucket and only writes to the target bucket.
 *   Use a read-only R2 token for the source.
 * - The target bucket name must end in -dev or -qual, so it can never write to production.
 * - It never deletes anything. Files that already exist in the target with the same
 *   size are skipped, so it is safe to run again.
 */
import {
  GetObjectCommand,
  HeadObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3'
import { config as loadEnv } from 'dotenv'

loadEnv({ path: '.env.media-copy' })

const apply = process.argv.slice(2).includes('apply')

const required = (name: string): string => {
  const value = process.env[name]?.trim()
  if (!value) {
    console.error(`Missing ${name}. Add it to .env.media-copy (see the media:copy section of .env.example).`)
    process.exit(1)
  }
  return value
}

const endpoint = required('R2_ENDPOINT')
const sourceBucket = required('SOURCE_BUCKET')
const targetBucket = required('TARGET_BUCKET')

if (!/-(dev|qual)$/.test(targetBucket) || targetBucket === sourceBucket) {
  console.error(
    `Refusing to write to "${targetBucket}": the target must be a bucket ending in -dev or -qual ` +
      'and must differ from the source.',
  )
  process.exit(1)
}

const client = (prefix: 'SOURCE' | 'TARGET'): S3Client =>
  new S3Client({
    region: 'auto',
    endpoint,
    forcePathStyle: true,
    credentials: {
      accessKeyId: required(`${prefix}_ACCESS_KEY_ID`),
      secretAccessKey: required(`${prefix}_SECRET_ACCESS_KEY`),
    },
  })

const source = client('SOURCE')
const target = client('TARGET')

const targetSize = async (key: string): Promise<number | undefined> => {
  try {
    const head = await target.send(new HeadObjectCommand({ Bucket: targetBucket, Key: key }))
    return head.ContentLength
  } catch (err) {
    const status = (err as { $metadata?: { httpStatusCode?: number } }).$metadata?.httpStatusCode
    if (status === 404) return undefined
    throw err
  }
}

let continuationToken: string | undefined
let copied = 0
let skipped = 0
let bytes = 0

console.log(`${apply ? 'Copying' : 'Dry run:'} ${sourceBucket} -> ${targetBucket}`)

do {
  const page = await source.send(
    new ListObjectsV2Command({ Bucket: sourceBucket, ContinuationToken: continuationToken }),
  )
  for (const object of page.Contents ?? []) {
    const key = object.Key
    if (!key) continue
    if ((await targetSize(key)) === object.Size) {
      skipped++
      continue
    }
    if (apply) {
      const file = await source.send(new GetObjectCommand({ Bucket: sourceBucket, Key: key }))
      await target.send(
        new PutObjectCommand({
          Bucket: targetBucket,
          Key: key,
          Body: await file.Body!.transformToByteArray(),
          ContentType: file.ContentType,
          CacheControl: file.CacheControl,
        }),
      )
    }
    console.log(`  ${apply ? 'copied' : 'would copy'} ${key} (${object.Size ?? 0} bytes)`)
    copied++
    bytes += object.Size ?? 0
  }
  continuationToken = page.IsTruncated ? page.NextContinuationToken : undefined
} while (continuationToken)

console.log(
  `${apply ? 'Copied' : 'Would copy'} ${copied} file(s), ${(bytes / 1024 / 1024).toFixed(1)} MB. ` +
    `Skipped ${skipped} already present.` +
    (apply ? '' : ' Run `npm run media:copy -- apply` to copy.'),
)
