import { useState, useRef } from 'react'
import type {
    CompatibilityCheckPopupMode,
    CompatibilityCheckPopupData,
    CompatibilityResultPopupData
} from '../components/Popup/Powermate/types'

const defaultCheckPopupData: CompatibilityCheckPopupData = { vin: null, email: null, agree: null }
const defaultResultPopupData: CompatibilityResultPopupData = { proceed: null, boostAvailable: null, manualCheckingProcessed: null }

export const usePowermateCompatibilityPopups = () => {
    const confirmCallbackRef = useRef<(() => void) | undefined>(undefined)
    const boostOrderCallbackRef = useRef<(() => void) | undefined>(undefined)
    const isBundleRef = useRef<boolean>(false)
    
    const [isBundle, setIsBundle] = useState<boolean>(false)
    const [warningPopupOpen, setWarningPopupOpen] = useState<boolean>(false)
    const [checkPopupMode, setCheckPopupMode] = useState<CompatibilityCheckPopupMode>('auto')
    const [checkPopupData, setCheckPopupData] = useState<CompatibilityCheckPopupData>(defaultCheckPopupData)
    const [checkPopupOpen, setCheckPopupOpen] = useState<boolean>(false)
    const [resultPopupOpen, setResultPopupOpen] = useState<boolean>(false)
    const [resultPopupData, setResultPopupData] = useState<CompatibilityResultPopupData>(defaultResultPopupData)
    
    const handleWarning = (confirmCallback?: () => void, boostOrderCallback?: () => void, isBundle?: boolean) => {
        setIsBundle(isBundle || false)
        isBundleRef.current = isBundle || false
        setWarningPopupOpen(true)
        confirmCallbackRef.current = confirmCallback
        boostOrderCallbackRef.current = boostOrderCallback
    }

    const handleCheck = (boostOrderCallback?: () => void, isBundle?: boolean) => {
        if (isBundle !== undefined) {
            setIsBundle(isBundle)
            isBundleRef.current = isBundle
        }
        setWarningPopupOpen(false)
        setCheckPopupMode('auto')
        setCheckPopupOpen(true)
        if (!boostOrderCallbackRef.current) {
            boostOrderCallbackRef.current = boostOrderCallback
        }
    }
    
    const handleConfirm = () => {
        confirmCallbackRef.current?.()
        setWarningPopupOpen(false)
    }

    const handleComplete = (
        proceed: boolean | null,
        boostAvailable: boolean | null,
        popupData?: CompatibilityCheckPopupData
    ) => {
        setIsBundle(isBundleRef.current || false)
        setCheckPopupData(popupData || defaultCheckPopupData)
        setCheckPopupOpen(false)
        setResultPopupData({ proceed, boostAvailable, manualCheckingProcessed: null })
        setResultPopupOpen(true)
    }

    const handleBoostOrder = () => {
        boostOrderCallbackRef.current?.()
        setResultPopupOpen(false)
        setResultPopupData(defaultResultPopupData)
    }

    const handleManualCheck = () => {
        setResultPopupOpen(false)
        setResultPopupData(defaultResultPopupData)
        setCheckPopupMode('manual')
        setCheckPopupOpen(true)
    }

    const handleManualComplete = (manualCheckingProcessed: boolean | null) => {
        setCheckPopupOpen(false)
        setResultPopupData({ proceed: null, boostAvailable: null, manualCheckingProcessed })
        setResultPopupOpen(true)
    }
    
    return {
        warningPopupOpen, setWarningPopupOpen,
        checkPopupMode, setCheckPopupMode, checkPopupData, checkPopupOpen, setCheckPopupOpen,
        resultPopupOpen, setResultPopupOpen,
        resultPopupData, isBundle,
        handleWarning, handleCheck, handleConfirm, handleComplete, handleBoostOrder, handleManualCheck, handleManualComplete
    }
}
