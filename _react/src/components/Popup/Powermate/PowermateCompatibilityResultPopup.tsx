import { useRef, useMemo, type FC, type ReactNode, useCallback } from 'react'
import type { CompatibilityResultPopupData } from './types'
import { useAppDispatch, useAppSelector } from '../../../redux/hooks'
import { fetchProducts } from '../../../redux/selectors/products'
import { fetchContent } from '../../../redux/selectors/content'
import { useDynamicSlice } from '../../../hooks/dynamic-slice'
import PopupWrap, { type PopupRefProps } from '../PopupWrap'

interface CompatibilityResultPopupProps {
    isBundle?: boolean
    data: CompatibilityResultPopupData
    open: boolean
    onClose: () => void
    onBoostOrder: () => void
    onManualCheck: () => void
}

type CompatibilityResultPopupButton = {
    slug: string
    text: string
    onClick: () => void
}

const PowermateCompatibilityResultPopup: FC<CompatibilityResultPopupProps> = ({ isBundle, data, open, onClose, onBoostOrder, onManualCheck }) => {
    const dispatch = useAppDispatch()

    const { clearCompatibility } = useDynamicSlice('compatibility', () => import('../../../redux/slices/compatibility'))
    
    const { products } = useAppSelector(fetchProducts)
    const { country } = useAppSelector(fetchContent)

    const currency: string = useMemo(() => country?.currency_code || 'USD', [country])

    const wrap = useRef<PopupRefProps>(null)

    const handleClose = useCallback(async () => {
        dispatch(clearCompatibility())
        wrap?.current?.close(() => onClose())
    }, [dispatch, clearCompatibility, onClose])

    const closeButton: CompatibilityResultPopupButton = useMemo(() => ({ slug: 'close', text: 'Close', onClick: handleClose }), [handleClose])
    const orderButton: CompatibilityResultPopupButton = useMemo(() => ({ slug: 'order', text: `Order ${isBundle ? 'ONE + Boost' : 'Now'}`, onClick: onBoostOrder }), [isBundle, onBoostOrder])
    const checkButton: CompatibilityResultPopupButton = useMemo(() => ({ slug: 'check', text: 'Check Performance Compatibility', onClick: onManualCheck }), [onManualCheck])

    const boostProduct = useMemo(() => products?.find(({ title }) => title.includes('Boost')), [products])

    const popupData: { title: string; texts: ReactNode[], buttons: CompatibilityResultPopupButton[] } = useMemo(() => {
        const { proceed, boostAvailable, manualCheckingProcessed } = data
        if (manualCheckingProcessed !== null) {
            return {
                title: 'Manual check',
                texts: [manualCheckingProcessed === true ? <>
                    Thank you for the information provided, <br />
                    we will check compatibility and send you <br />
                    a response within 2 working days.
                </> : <>
                    Request for manual check error. <br />
                    Try again later.
                </>],
                buttons: [closeButton]
            }
        }
        if (proceed !== null && boostAvailable !== null) {
            if (proceed === true && boostAvailable === true) {
                return {
                    title: 'Boost available / Performance check',
                    texts: [
                        <>Your vehicle is compatible with PowerMate Boost.</>,
                        <>Your vehicle may also support PowerMate Performance.</>
                    ],
                    buttons: [orderButton, checkButton]
                }
            }
            if (proceed === false && boostAvailable === true) {
                return {
                    title: 'PowerMate Boost is available',
                    texts: [
                        <>The Performance version is not compatible with <br />your car, but the Boost is suitable.</>,
                        ...(boostProduct?.price ? [<>You can order it now at the presale price of {boostProduct.price.toFixed(0)} {currency}</>] : [])
                    ],
                    buttons: [closeButton, orderButton]
                }
            }
            if (proceed === true && boostAvailable === false) {
                return {
                    title: 'Additional compatibility check required',
                    texts: [<>Your vehicle requires an additional compatibility check.</>],
                    buttons: [closeButton, checkButton]
                }
            }
            if (proceed === false && boostAvailable === false) {
                return {
                    title: 'No PowerMate upgrade available',
                    texts: [<>No PowerMate upgrade is available for this VIN.</>],
                    buttons: [closeButton]
                }
            }
        }
        return { title: '', texts: [], buttons: [] }
    }, [data, boostProduct, currency, closeButton, orderButton, checkButton])

    return (
        <PopupWrap
            ref={wrap}
            id="powermate-compatibility-result-popup"
            className={`compatibility-dialog compatibility-result-dialog`}
            backgroundType="color"
            background="#171717"
            open={open}
            onClose={handleClose}
        >
            <div className="compatibility-dialog-title">{popupData.title}</div>
            <div className="compatibility-dialog-texts">
                {popupData.texts.map((text, ti) => <div key={ti}>{text}</div>)}
            </div>
  	        <div className={`compatibility-dialog-buttons`}>
                {popupData.buttons.map(({ slug, text, onClick }) => (
                    <button
                        key={slug}
                        type="button"
                        className="compatibility-dialog-button"
                        onClick={onClick}
                    >
                        {text}
                    </button>
                ))}
            </div>
        </PopupWrap>
    )
}

export default PowermateCompatibilityResultPopup
