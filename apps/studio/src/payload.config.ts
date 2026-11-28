import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { contentLocale } from '@yechan/cms-types'

import { Users } from 'features/auth'
import { Media } from 'features/media'
import { Pages } from 'features/pages'
import { env } from 'shared/lib/env'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
  serverURL: env.studioUrl,
  routes: { admin: '/' },
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: dirname,
      importMapFile: path.resolve(dirname, 'app/(payload)/importMap.js'),
    },
  },
  cors: [env.webUrl],
  csrf: [env.webUrl],
  collections: [Pages, Media, Users],
  localization: {
    locales: [
      { code: 'ko', label: '한국어' },
      { code: 'en', label: 'English' },
    ],
    defaultLocale: contentLocale,
    fallback: true,
  },
  editor: lexicalEditor(),
  secret: env.payloadSecret,
  typescript: {
    declare: false,
    outputFile: path.resolve(dirname, '../../../packages/cms-types/src/payload-types.ts'),
  },
  db: postgresAdapter({
    pool: { connectionString: env.databaseUri },
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
})
