import type { Locale, Project } from '@yechan/cms-types'
import { FadeIn, PageIntro, Section, Summary } from '@yechan/ui'

import { asDoc } from 'shared/lib/cms/relation'
import { formatPeriod } from 'shared/lib/format-date'

import { getProjectMessages } from '../../lib/messages'
import { BackToProjects } from '../BackToProjects/back-to-projects.index'
import { MetadataField } from '../MetadataField/metadata-field.index'

import * as S from './project-detail.styled'

const ExternalLink = ({ url, label }: { url: string; label?: string | null }) => (
  <a href={url} target='_blank' rel='noopener noreferrer'>
    {label || url.replace(/^https?:\/\/(www\.)?/, '')}
  </a>
)

type Props = {
  project: Project
  locale: Locale
}

export function ProjectDetail({ project, locale }: Props) {
  const messages = getProjectMessages(locale)
  const { detail } = messages
  const source = project.links?.find((link) => link.type === 'github')
  const website = project.links?.find((link) => link.type === 'website')
  const skills = (project.stack ?? []).map(asDoc).filter((skill) => skill !== null)
  const steps = project.processSteps ?? []
  const period = formatPeriod(locale, project.date, project.endDate, project.datePrecision)
  const isOngoing = !project.endDate && project.status === 'in-progress'

  const sections = [
    <S.Header key='header'>
      <BackToProjects href={`/${locale}/projects`} label={messages.backToProjects} />
      <PageIntro
        title={project.title}
        description={project.tagline}
        aside={project.status && messages.status[project.status]}
      />
    </S.Header>,
    <Section key='info' heading={detail.info} layout='aside'>
      <S.Metadata>
        <MetadataField
          label={detail.period}
          value={period ? `${period}${isOngoing ? `–${detail.present}` : ''}` : detail.notSpecified}
        />
        {project.scope && <MetadataField label={detail.scope} value={project.scope} />}
        {website && <MetadataField label={detail.website} value={<ExternalLink {...website} />} />}
        <MetadataField
          label={detail.source}
          value={source ? <ExternalLink {...source} /> : detail.noSource}
        />
      </S.Metadata>
    </Section>,
    project.summary && (
      <Section key='overview' heading={detail.overview} layout='aside'>
        <S.Body>{project.summary}</S.Body>
      </Section>
    ),
    <Section key='skills' heading={detail.skills} layout='aside'>
      <S.Skills>
        <S.Body>
          {skills.length ? skills.map((skill) => skill.name).join(' · ') : detail.noSkills}
        </S.Body>
        {project.stackNote && <S.Note>{project.stackNote}</S.Note>}
      </S.Skills>
    </Section>,
    steps.length > 0 && (
      <Section key='process' heading={detail.process}>
        <S.Steps>
          {steps.map((step) => (
            <li key={step.id ?? step.title}>
              <Summary title={step.title} description={step.description} />
            </li>
          ))}
        </S.Steps>
      </Section>
    ),
    project.designFocus && (
      <Section key='focus' heading={detail.designFocus} layout='aside'>
        <S.Body>{project.designFocus}</S.Body>
      </Section>
    ),
  ].filter(Boolean)

  return sections.map((section, index) => (
    <FadeIn key={index} index={index}>
      {section}
    </FadeIn>
  ))
}
