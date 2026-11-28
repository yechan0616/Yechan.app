const read = (name: string) => {
  const value = process.env[name]
  if (!value) throw new Error(`Missing environment variable: ${name}`)
  return value
}

export const env = {
  databaseUri: read('DATABASE_URI'),
  payloadSecret: read('PAYLOAD_SECRET'),
  studioUrl: read('STUDIO_URL'),
  webUrl: read('WEB_URL'),
  webInternalUrl: process.env.WEB_INTERNAL_URL ?? read('WEB_URL'),
  revalidateSecret: read('REVALIDATE_SECRET'),
}
