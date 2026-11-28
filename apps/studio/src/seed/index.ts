import { getPayload, type Payload } from 'payload'

import type { Page } from '@yechan/cms-types'

import config from '../payload.config'
import * as content from './content'

const richText = (paragraphs: readonly string[]) => ({
  root: {
    type: 'root',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children: paragraphs.map((text) => ({
      type: 'paragraph',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      textFormat: 0,
      children: [
        { type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 },
      ],
    })),
  },
})

const createSkill = async (payload: Payload, name: string) => {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return (await payload.create({ collection: 'skills', data: { name, slug } })).id
}

const seedProjects = async (payload: Payload) => {
  await payload.delete({ collection: 'projects', where: { id: { exists: true } } })
  await payload.delete({ collection: 'skills', where: { id: { exists: true } } })

  const skillIds = new Map<string, number>()
  for (const name of content.skills) skillIds.set(name, await createSkill(payload, name))

  const ids = new Map<string, number>()
  for (const [index, project] of content.projects.entries()) {
    const { stack, repository, website, ...rest } = project
    const links = [
      repository && {
        type: 'github' as const,
        label: repository.replace('https://', ''),
        url: repository,
      },
      website && { type: 'website' as const, url: website },
    ].filter((link) => !!link)
    const doc = await payload.create({
      collection: 'projects',
      data: {
        ...rest,
        datePrecision: 'month',
        links,
        stack: stack.map((name) => skillIds.get(name)).filter((id) => id !== undefined),
        order: index + 1,
        _status: 'published',
      },
    })
    ids.set(project.slug, doc.id)
  }
  return ids
}

const seedTimeline = async (payload: Payload) => {
  await payload.delete({ collection: 'timeline', where: { id: { exists: true } } })

  for (const [index, item] of content.timeline.entries()) {
    const { year, isHighlighted = false, ...rest } = item
    await payload.create({
      collection: 'timeline',
      data: {
        ...rest,
        isHighlighted,
        date: `${year}-01-01T12:00:00.000Z`,
        datePrecision: 'year',
        order: index + 1,
      },
    })
  }
}

const upsertPage = async (
  payload: Payload,
  slug: string,
  title: string,
  layout: Page['layout'],
) => {
  const found = await payload.find({ collection: 'pages', where: { slug: { equals: slug } } })
  const data = { slug, title, layout, _status: 'published' as const }
  if (found.docs[0]) await payload.update({ collection: 'pages', id: found.docs[0].id, data })
  else await payload.create({ collection: 'pages', data })
}

const seedPages = async (payload: Payload, projectIds: Map<string, number>) => {
  await upsertPage(payload, 'home', 'Home', [
    { blockType: 'hero' },
    {
      blockType: 'overview',
      sections: [
        {
          heading: 'Building',
          source: 'projects',
          projects: [projectIds.get('quiet-hours')].filter((id) => id !== undefined),
          limit: 1,
        },
        {
          heading: 'Projects',
          source: 'featuredProjects',
          limit: 3,
          viewAllLabel: 'View All',
          viewAllHref: '/projects',
        },
        {
          heading: 'History',
          source: 'timeline',
          limit: 3,
          viewAllLabel: 'View All',
          viewAllHref: '/history',
        },
      ],
    },
    { blockType: 'richText', heading: 'Now', content: richText(content.now) },
    {
      blockType: 'contact',
      heading: 'Contact',
      text: 'Find me on {links}, or write to {email}',
    },
  ])

  await upsertPage(payload, 'projects', 'Projects', [
    {
      blockType: 'pageIntro',
      backLabel: 'Back to home',
      backHref: '/',
      title: 'Projects',
      description: 'A selection of things I’ve built, from everyday tools to simpler interfaces.',
    },
    { blockType: 'projectList', source: 'all', pageSize: 5 },
  ])

  await upsertPage(payload, 'history', 'History', [
    {
      blockType: 'pageIntro',
      backLabel: 'Back to home',
      backHref: '/',
      title: 'History',
      description: 'Experience and education, year by year.',
    },
    { blockType: 'timeline' },
  ])
}

const seedProfile = async (payload: Payload) => {
  await payload.updateGlobal({
    slug: 'profile',
    data: {
      name: content.profile.name,
      role: content.profile.role,
      tagline: null,
      bio: richText(content.profile.bio),
      email: content.profile.email,
      socialLinks: content.profile.socialLinks.map((link) => ({ ...link })),
      profileImage: null,
      bannerImage: null,
      resume: null,
    },
  })
}

const seedSite = async (payload: Payload) => {
  await payload.updateGlobal({
    slug: 'siteSettings',
    data: {
      siteName: content.site.name,
      seo: { title: content.site.name, description: content.site.description, ogImage: null },
      favicon: null,
      footerText: content.site.footer,
    },
  })
  await payload.updateGlobal({ slug: 'navigation', data: { items: [] } })
}

const clearUnused = async (payload: Payload) => {
  await payload.delete({ collection: 'certifications', where: { id: { exists: true } } })
  await payload.delete({ collection: 'media', where: { id: { exists: true } } })
}

const payload = await getPayload({ config })
const projectIds = await seedProjects(payload)
await seedTimeline(payload)
await seedPages(payload, projectIds)
await seedProfile(payload)
await seedSite(payload)
await clearUnused(payload)
payload.logger.info('Seed complete')
process.exit(0)
