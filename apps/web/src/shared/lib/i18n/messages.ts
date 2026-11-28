import type { Locale } from '@yechan/cms-types'

const messages = {
  en: {
    backToHome: 'Back to home',
    viewAll: 'View All',
    pagination: { navigation: 'Pagination', previous: 'Previous page', next: 'Next page' },
    error: {
      title: 'This page couldn’t be loaded.',
      description: 'Check your connection and try again.',
      retry: 'Try again',
    },
    notFound: {
      title: 'Page not found',
      description: 'Check the URL or return to the home page.',
    },
  },
} as const

export type Messages = (typeof messages)[Locale]

export const getMessages = (locale: Locale): Messages => messages[locale]
