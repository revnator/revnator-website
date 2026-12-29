import type { CollectionBeforeChangeHook, CollectionBeforeOperationHook, CollectionConfig } from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'
import { mediaFileURL, mediaFolder, tidyFilename } from '../utilities/mediaFolder'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

/** New uploads get a lower-case, hyphenated file name ("Logo DP.png" → "logo-dp.png"). */
const tidyUploadName: CollectionBeforeOperationHook = ({ operation, req }) => {
  if ((operation === 'create' || operation === 'update') && req.file?.name) {
    req.file.name = tidyFilename(req.file.name)
  }
}

/**
 * Every new file goes into a dated folder in the bucket, e.g.
 * uploads/2026/12/hero.jpg. The storage adapter reads `prefix` when it
 * uploads (src/plugins/index.ts) and when it builds the public URL.
 * Replacing a file moves it to the current month; editing alt text or the
 * caption leaves it where it is.
 */
const setFolder: CollectionBeforeChangeHook = ({ data, operation, req }) => {
  if (operation === 'create' || req.file) {
    data.prefix = mediaFolder(new Date())
  }
  return data
}

export const Media: CollectionConfig = {
  slug: 'media',
  folders: true,
  admin: {
    group: 'System',
    description: 'Images used across the site. Files are stored in Cloudflare R2 under uploads/<year>/<month>/.',
    defaultColumns: ['filename', 'alt', 'filesize', 'updatedAt'],
    listSearchableFields: ['filename', 'alt'],
    pagination: { defaultLimit: 50 },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  hooks: {
    beforeOperation: [tidyUploadName],
    beforeChange: [setFolder],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      admin: {
        description: 'Describe the image for people who cannot see it. Leave empty only for decorative images.',
      },
    },
    {
      name: 'caption',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
    },
  ],
  upload: {
    // Used only when R2 is not configured (the storage plugin turns local storage off otherwise).
    staticDir: path.resolve(dirname, '../../public/media'),
    // What the admin shows in lists, upload fields and the file picker: the 400px
    // thumbnail from R2. A size name here would make Payload point at its own
    // /api/media/file route, which this setup does not serve (files are public on R2),
    // so every preview in the admin was a broken image.
    adminThumbnail: ({ doc }) => {
      const d = doc as { filename?: string | null; prefix?: string | null; sizes?: { thumbnail?: { filename?: string | null } } }
      const file = d.sizes?.thumbnail?.filename || d.filename
      return file ? mediaFileURL(file, d.prefix) : null
    },
    displayPreview: true,
    focalPoint: true,
    // Large phone photos are scaled down before anything is stored.
    resizeOptions: { width: 2560, height: 2560, fit: 'inside', withoutEnlargement: true },
    imageSizes: [
      { name: 'thumbnail', width: 400, height: 400, position: 'centre' },
      { name: 'card', width: 600, height: 400, position: 'centre' },
      { name: 'logo', width: 240, height: 80, position: 'centre' },
      { name: 'logoLarge', width: 480, height: 160, position: 'centre' },
      { name: 'favicon', width: 256, height: 256, position: 'centre' },
      { name: 'heroProduct', width: 1200, height: 800, position: 'centre' },
      { name: 'featureScreenshot', width: 900, height: 600, position: 'centre' },
      { name: 'blogThumbnail', width: 800, height: 450, position: 'centre' },
      { name: 'blogFeatured', width: 1280, height: 720, position: 'centre' },
      { name: 'ogImage', width: 1200, height: 630, position: 'centre' },
      { name: 'avatar', width: 200, height: 200, position: 'centre' },
      { name: 'icon', width: 96, height: 96, position: 'centre' },
    ],
    mimeTypes: ['image/*'],
  },
}
