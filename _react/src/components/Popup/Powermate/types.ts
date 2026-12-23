import type { ReactNode } from 'react'

export type CompatibilityResultPopupType = 'success' | 'boost' | 'warning' | 'default'

export type CompatibilityResultPopupData = {
    title: string
    texts: ReactNode[]
    buttons: { slug: string; text: string; onClick: () => void }[]
}

export type PowermateCompatibilityPopupsProps = {
    isBundle?: boolean
    warningPopupOpen: boolean
    setWarningPopupOpen: (state: boolean) => void
    checkPopupOpen: boolean
    setCheckPopupOpen: (state: boolean) => void
    resultPopupOpen: boolean
    setResultPopupOpen: (state: boolean) => void
    handleCheck: (boostOrderCallback?: () => void) => void
    handleConfirm: () => void
    handleComplete: (proceed: boolean, boostAvailable?: boolean | null) => void
    handleBoostOrder: () => void
    resultPopupType: CompatibilityResultPopupType
}