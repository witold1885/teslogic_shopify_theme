export interface SubscribeState {
    loading: boolean
    customSubscribed: boolean
    discountSubscribed: boolean
    vipSubscribed: boolean
    contacted: boolean
    error: string|null
    customSubscribeError: string|null
    discountSubscribeError: string|null
    vipSubscribeError: string|null
    contactError: string|null
}

export const initialState: SubscribeState = {
    loading: false,
    customSubscribed: false,
    discountSubscribed: false,
    vipSubscribed: false,
    contacted: false,
    error: null,
    customSubscribeError: null,
    discountSubscribeError: null,
    vipSubscribeError: null,
    contactError: null
}
