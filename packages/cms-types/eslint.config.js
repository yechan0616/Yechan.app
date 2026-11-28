import base from '@yechan/eslint-config/base'

const config = [...base, { ignores: ['src/payload-types.ts'] }]

export default config
