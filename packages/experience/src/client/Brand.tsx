import type { HeroBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-conversation/client'
import type { SidebarBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-sidebar/client'

type PandaAIBrandMarkProps = HeroBrandMarkOwnerProps & SidebarBrandMarkOwnerProps

/** Temporary code-native mark that can be replaced by final PandaAI artwork. */
export function PandaAIBrandMark({ size, className, markText = 'P' }: PandaAIBrandMarkProps & { markText?: string }) {
  const classes = ['pandaai-brand-mark', className].filter(Boolean).join(' ')
  return (
    <svg
      aria-label="PandaAI"
      className={classes}
      height={size}
      role="img"
      viewBox="0 0 32 32"
      width={size}
    >
      <rect x="2" y="2" width="28" height="28" rx="9" fill="currentColor" />
      <text x="16" y="21" textAnchor="middle" fill="white" fontSize="15" fontFamily="system-ui" fontWeight="800">{markText}</text>
    </svg>
  )
}

/** PandaAI wordmark for the sidebar brand-name slot. */
export function PandaAIBrandName({ brandName = 'PandaAI' }: { brandName?: string }) {
  return <span className="pandaai-brand-name">{brandName}</span>
}
