import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { defaultLocale, locales } from '@yechan/cms-types'

import { Users } from 'features/auth'
import { Certifications } from 'features/certifications'
import { Media } from 'features/media'
import { Navigation } from 'features/navigation'
import { Pages } from 'features/pages'
import { Profile } from 'features/profile'
import { Projects } from 'features/projects'
import { SiteSettings } from 'features/site-settings'
import { Skills } from 'features/skills'
import { Timeline } from 'features/timeline'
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
  collections: [Pages, Projects, Skills, Timeline, Certifications, Media, Users],
  globals: [Profile, SiteSettings, Navigation],
  localization: {
    locales: locales.map((code) => ({ code, label: code.toUpperCase() })),
    defaultLocale,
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
