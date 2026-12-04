import type { Country, MenuItem, Blog, Region, Video } from '../../types/shopify'

export interface ContentState {
    country?: Country | null
    regions?: Region[]
    main_menu?: MenuItem[]
    footer_menu?: MenuItem[]
    custom_title?: string | null
    custom_menu?: MenuItem[]
    custom_data?: Record<string, any>
    features?: Record<string, Blog>
    videos?: Video[]
    loading: boolean
    error?: string|null
}

export const initialState: ContentState = {
    country: null,
    regions: [],
    main_menu: [],
    footer_menu: [],
    custom_title: null,
    custom_menu: [],
    custom_data: {},
    features: {},
    videos: [],
    loading: false,
    error: null
}
