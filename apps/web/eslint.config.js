import next, { layerRules } from '@yechan/eslint-config/next'

const config = [
  ...next,
  {
    rules: layerRules([
      { target: './src/shared', from: ['./src/features', './src/blocks', './src/app'] },
      { target: './src/features', from: ['./src/blocks', './src/app'] },
      { target: './src/blocks', from: ['./src/app'] },
    ]),
  },
]

export default config
