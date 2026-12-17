import type { ComponentType, FC } from 'react'
import type { PromotionBannerProps } from './types'
import { getComponent } from '../../layouts/components'

const BlackFridayHero = getComponent(() => import('./BlackFridayHero.tsx'))
const ChristmasHero = getComponent(() => import('./ChristmasHero.tsx'))

const promotionComponents: Record<string, ComponentType<PromotionBannerProps>> = {
    bf26: BlackFridayHero,
    xmas26: ChristmasHero,
}

const PromotionBanner: FC<PromotionBannerProps> = ({ promotion, background, onExpand }) => {
    const Component = promotion ? promotionComponents[promotion] : null
    
    return Component ? (
        <Component className="promotion-banner" background={background} onExpand={onExpand} />
    ) : null
}

export default PromotionBanner
