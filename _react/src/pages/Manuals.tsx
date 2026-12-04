import { useState, type FC, type ReactNode } from 'react'
import '../assets/styles/manuals.scss'
import { mountForShopify } from './mount'
import { useAppSelector } from '../redux/hooks'
import { fetchContent } from '../redux/selectors/content'
import type { MenuItem } from '../types/shopify'

const Manuals: FC = () => {
    const { custom_menu } = useAppSelector(fetchContent)

    const [selectedMenuItem, setSelectedMenuItem] = useState<ReactNode | null>((custom_menu?.[0] as MenuItem)?.title || null)

    return (
        <div className="manuals" id="manuals">
            <div className="manuals__title">Screenmate Dash Manuals</div>
            <div className="manuals__body">
                <div className="manuals__menu">
                    <div className="manuals__menu-title">Select Manuals</div>
                    <div className="manuals__menu-list">
                        {custom_menu?.map(({ title }, index) => (
                            <div
                                key={index}
                                className={`manuals__menu-item ${selectedMenuItem === title ? 'active' : ''}`}
                                onClick={() => setSelectedMenuItem(title)}
                            >
                                {title}
                            </div>
                        ))}
                    </div>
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
