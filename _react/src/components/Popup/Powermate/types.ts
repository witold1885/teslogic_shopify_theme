export type CompatibilityCheckPopupMode = 'auto' | 'manual'

export type CompatibilityCheckPopupData = {
    vin: string | null
    email: string | null
    agree: boolean | null
}

export type CompatibilityResultPopupData = {
    proceed: boolean | null
    boostAvailable: boolean | null
    manualCheckingProcessed: boolean | null
}

export type PowermateCompatibilityPopupsProps = {
    isBundle?: boolean
    warningPopupOpen: boolean
    setWarningPopupOpen: (state: boolean) => void
    checkPopupMode: CompatibilityCheckPopupMode
    setCheckPopupMode: (state: CompatibilityCheckPopupMode) => void
    checkPopupData: CompatibilityCheckPopupData
    checkPopupOpen: boolean
    setCheckPopupOpen: (state: boolean) => void
    resultPopupOpen: boolean
    setResultPopupOpen: (state: boolean) => void
    resultPopupData: CompatibilityResultPopupData
    handleCheck: (boostOrderCallback?: () => void) => void
    handleConfirm: () => void
    handleComplete: (
        proceed: boolean | null,
        boostAvailable: boolean | null,
        popupData?: CompatibilityCheckPopupData
    ) => void
    handleBoostOrder: () => void
    handleManualCheck: () => void
    handleManualComplete: (manualCheckingProcessed: boolean | null) => void
}
