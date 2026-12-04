import type { ReactNode } from 'react'
import type { Product } from './product'

export interface Region {
    name: string
    subregions: Subregion[]
}

export interface Subregion {
    name: string
    countries: Country[]
}

export interface Country {
    name: string
    iso_code: string
    currency_code: string
    currency_symbol: string
    vat_percent?: number
    flag?: string
}

export interface RegionsResponse {
    success: boolean
    regions: Region[]
}

interface MenuItem {
    title: ReactNode
    url?: string
    children?: MenuItem[]
}

interface Blog {
    title: string
    items: Feature[]
}

interface Feature {
    title: string
    image: string
    content: TrustedHTML
}

interface Video {
    id?: string | null
    videoUrl: string
    videoCover: string
    channelTitle: string
    channelImage: string
    html: string
}

declare global {
    interface Window {
        ShopifyReactData?: {
            content: {
                country: Country
                main_menu: MenuItem[]
                footer_menu: MenuItem[]
                custom_title?: string | null
                custom_menu?: MenuItem[]
                custom_data?: Record<string, any>
                features?: Record<string, Blog>
                videos?: Video[]
            }
            cart: { item_count: number }
            products: Product[]
            product: Product
            additionalProducts: Product[]
            bundleProducts: Product[]
        } | null
        ShopifyAnalytics?: {
            publish: (event: string, data?: Record<string, unknown>) => Promise<boolean>
        }
    }
}
