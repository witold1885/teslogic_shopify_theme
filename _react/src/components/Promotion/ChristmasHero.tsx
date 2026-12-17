import { type FC } from 'react'
import type { PromotionBannerProps } from './types'
import './christmas-hero.scss'
import Snowfall from './Snowfall'
import Image from '../Common/Image'
import tree from '../../assets/images/promotion/christmas/xmas-hero-tree.png'

const discounts: { percent: number; text: string }[] = [
    { percent: 15, text: 'Everything' },
    { percent: 25, text: 'Bundles' },
]

const ChristmasHero: FC<PromotionBannerProps> = ({ onExpand }) => {
    return (
        <div className="xmas-hero">
            <Snowfall />
            <Image className="xmas-hero-tree" src={tree} />
            <div className="xmas-hero-inner">
                <h1 className="xmas-hero-inner-title">Christmas Sale</h1>
                <div className="xmas-hero-inner-discounts">
                    <div className="xmas-hero-inner-discounts-border xmas-hero-inner-discounts-border-top" />
                    <div className="xmas-hero-inner-discounts-items">
                        {discounts.map(({ percent, text }, index) => (
                            <div className="xmas-hero-inner-discount" key={index}>
                                <div className="xmas-hero-inner-discount-percent">{percent} % OFF</div>
                                <div className="xmas-hero-inner-discount-text">{text}</div>
                            </div>
                        ))}
                    </div>
                    <div className="xmas-hero-inner-discounts-border xmas-hero-inner-discounts-border-bottom" />
                </div>
                <div className="xmas-hero-inner-date">December 21–24</div>
            </div>
            <div className="xmas-hero-expand" onClick={onExpand}>
                <div>
                    <svg width="47" height="25" viewBox="0 0 47 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.21009 0.567537L23.3351 20.1894L43.4601 0.567534C43.8371 0.190525 44.2772 0.00202063 44.7803 0.00202059C45.2834 0.00202055 45.7235 0.190525 46.1005 0.567533C46.4775 0.944542 46.666 1.38461 46.666 1.88773C46.666 2.39086 46.4983 2.81013 46.1629 3.14555L24.7177 24.0252C24.3407 24.4022 23.8791 24.5908 23.3331 24.5908C22.787 24.5908 22.3255 24.4022 21.9485 24.0252L0.503285 3.20794C0.16787 2.83093 0.000160425 2.38013 0.00016038 1.85554C0.000160334 1.33094 0.188664 0.890879 0.565674 0.535338C0.94268 0.179796 1.38274 0.00135274 1.88587 1.10261e-05C2.38899 -0.00133068 2.82906 0.187174 3.20607 0.565524L3.21009 0.567537Z" fill="white"/>
                    </svg>
                </div>
            </div>
        </div>
    )
}

export default ChristmasHero
