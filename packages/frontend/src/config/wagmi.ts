import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { mantleSepolia } from './chains'

export const wagmiConfig = getDefaultConfig({
  appName: 'IntentFi',
  projectId: 'intentfi-demo',
  chains: [mantleSepolia],
})
