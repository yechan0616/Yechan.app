import next from '@yechan/eslint-config/next'

const config = [...next, { ignores: ['src/app/(payload)/**', 'src/migrations/**'] }]

export default config
