import 'server-only'

const read = (name: string) => {
  const value = process.env[name]
  if (!value) throw new Error(`Missing environment variable: ${name}`)
  return value
}

export const env = {
  cmsUrl: read('CMS_URL'),
  siteUrl: read('NEXT_PUBLIC_SITE_URL'),
  revalidateSecret: read('REVALIDATE_SECRET'),
}
