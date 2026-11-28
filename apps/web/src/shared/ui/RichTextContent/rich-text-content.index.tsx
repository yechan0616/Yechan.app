import { Fragment, type ReactNode } from 'react'

import * as S from './rich-text-content.styled'

type LexicalNode = {
  type: string
  children?: LexicalNode[]
  text?: string
  format?: number | string
  tag?: string
  listType?: 'bullet' | 'number' | 'check'
  fields?: { url?: string; newTab?: boolean }
}

type Props = {
  data: unknown
  spacing?: 'none' | 'md'
}

const FORMAT = { bold: 1, italic: 2, strikethrough: 4, underline: 8, code: 16 } as const

const renderText = (node: LexicalNode, key: number) => {
  const format = typeof node.format === 'number' ? node.format : 0
  let content: ReactNode = node.text
  if (format & FORMAT.code) content = <code>{content}</code>
  if (format & FORMAT.bold) content = <strong>{content}</strong>
  if (format & FORMAT.italic) content = <em>{content}</em>
  if (format & FORMAT.underline) content = <u>{content}</u>
  if (format & FORMAT.strikethrough) content = <s>{content}</s>
  return <Fragment key={key}>{content}</Fragment>
}

const renderNodes = (nodes: LexicalNode[] = []): ReactNode =>
  nodes.map((node, index) => {
    const children = renderNodes(node.children)

    switch (node.type) {
      case 'text':
        return renderText(node, index)
      case 'linebreak':
        return <br key={index} />
      case 'paragraph':
        return <p key={index}>{children}</p>
      case 'heading': {
        const Tag = (node.tag === 'h1' ? 'h2' : (node.tag ?? 'h2')) as 'h2' | 'h3' | 'h4'
        return <Tag key={index}>{children}</Tag>
      }
      case 'list':
        return node.listType === 'number' ? (
          <ol key={index}>{children}</ol>
        ) : (
          <ul key={index}>{children}</ul>
        )
      case 'listitem':
        return <li key={index}>{children}</li>
      case 'quote':
        return <blockquote key={index}>{children}</blockquote>
      case 'link':
      case 'autolink': {
        const url = node.fields?.url
        if (!url) return <Fragment key={index}>{children}</Fragment>
        const external = node.fields?.newTab
        return (
          <a
            key={index}
            href={url}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
          >
            {children}
          </a>
        )
      }
      default:
        return <Fragment key={index}>{children}</Fragment>
    }
  })

const getRoot = (data: unknown) => {
  if (typeof data !== 'object' || data === null || !('root' in data)) return null
  const root = (data as { root?: LexicalNode }).root
  return root?.children?.length ? root : null
}

export function RichTextContent({ data, spacing = 'md' }: Props) {
  const root = getRoot(data)
  if (!root) return null

  return <S.Root $spacing={spacing}>{renderNodes(root.children)}</S.Root>
}
