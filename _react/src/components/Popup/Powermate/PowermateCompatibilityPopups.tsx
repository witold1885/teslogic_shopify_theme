import type { FC } from 'react'
import type { PowermateCompatibilityPopupsProps } from './types.ts'
import './powermate-compatibility-dialog.scss'
import { getComponent } from '../../../layouts/components'

const PowermateCompatibilityWarningPopup = getComponent(() => import('./PowermateCompatibilityWarningPopup.tsx'), true)
const PowermateCompatibilityCheckPopup = getComponent(() => import('./PowermateCompatibilityCheckPopup.tsx'), true)
const PowermateCompatibilityResultPopup = getComponent(() => import('./PowermateCompatibilityResultPopup.tsx'), true)

const PowermateCompatibilityPopups: FC<PowermateCompatibilityPopupsProps> = ({
    warningPopupOpen, setWarningPopupOpen,
    checkPopupMode, setCheckPopupMode, checkPopupData, checkPopupOpen, setCheckPopupOpen,
    resultPopupOpen, setResultPopupOpen,
    handleCheck, handleConfirm, handleComplete, handleBoostOrder, handleManualCheck, handleManualComplete,
    resultPopupData, isBundle
}) => {
    return (<>
        {PowermateCompatibilityWarningPopup && PowermateCompatibilityCheckPopup && PowermateCompatibilityResultPopup && (<>
            {warningPopupOpen && (
                <PowermateCompatibilityWarningPopup
                    isBundle={isBundle}
                    open={warningPopupOpen}
                    onClose={() => setWarningPopupOpen(false)}
                    onCheck={handleCheck}
                    onConfirm={handleConfirm}
                />
            )}
            {checkPopupOpen && (
                <PowermateCompatibilityCheckPopup
                    mode={checkPopupMode}
                    popupData={checkPopupData}
                    open={checkPopupOpen}
                    onClose={() => setCheckPopupOpen(false)}
                    onCompleted={handleComplete}
                    onManualCompleted={handleManualComplete}
                />
            )}
            {resultPopupOpen && (
                <PowermateCompatibilityResultPopup
                    isBundle={isBundle}
                    data={resultPopupData}
                    open={resultPopupOpen}
                    onClose={() => {
                        setResultPopupOpen(false)
                        setCheckPopupMode('auto')
                    }}
                    onBoostOrder={handleBoostOrder}
                    onManualCheck={handleManualCheck}
                />
            )}
        </>)}
    </>)

}

export default PowermateCompatibilityPopups
