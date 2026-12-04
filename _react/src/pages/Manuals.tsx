import { useMemo, type FC } from 'react'
import '../assets/styles/manuals.scss'
import { mountForShopify } from './mount'

const Manuals: FC = () => {
    // console.log(window.location.pathname)
    // const slug = useMemo(() => window.location.pathname.split('/').pop(), [window.location.pathname])
    // console.log({ slug })

    return (
        <div className="manuals" id="manuals">
            <div className="manuals__title">Screenmate Dash Manuals</div>
            <div className="manuals__body">
                <div className="manuals__menu">
                    <div className="manuals__menu-title">Select Manuals</div>
                    <div className="manuals__menu-list"></div>
                </div>
                <div className="manuals__content">
                    <div className="manuals__content-title"></div>
                    <div className="manuals__content-links">
                        <div className="manuals__content-links-title">PDF Manuals:</div>
                        <div className="manuals__content-links-items"></div>
                    </div>
                    <div className="manuals__content-videos">
                        <div className="manuals__content-videos-title">Video Installation Guides:</div>
                        <div className="manuals__content-videos-items"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

mountForShopify('react-manuals-root', Manuals)

export default Manuals
