import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { CustomSubscribePayload, DiscountSubscribePayload, FeedbackPayload, SubscribeResponse } from '../../types/subscribe'
import { initialState } from '../states/subscribe'

export const customSubscribe = createAsyncThunk(
    'subscribe/customSubscribe',
    async (data: CustomSubscribePayload, { rejectWithValue }) => {
        const { default: api } = await import('../api')
        const result = await api.post<SubscribeResponse>('mail/custom-subscribe', data)

        if (!result.success) {
            return rejectWithValue(result.message)
        }

        if (!result.data.success) {
            return rejectWithValue(result.data.message)
        }

        return result.data
    }
)

export const discountSubscribe = createAsyncThunk(
    'subscribe/discountSubscribe',
    async (data: DiscountSubscribePayload, { rejectWithValue }) => {
        const { default: api } = await import('../api')
        const result = await api.post<SubscribeResponse>('mail/discount-subscribe', data)

        if (!result.success) {
            return rejectWithValue(result.message)
        }

        if (!result.data.success) {
            return rejectWithValue(result.data.message)
        }

        return result.data
    }
)

export const vipSubscribe = createAsyncThunk(
    'subscribe/vipSubscribe',
    async (data: CustomSubscribePayload, { rejectWithValue }) => {
        const { default: api } = await import('../api')
        const result = await api.post<SubscribeResponse>('mail/vip-subscribe', data)

        if (!result.success) {
            return rejectWithValue(result.message)
        }

        if (!result.data.success) {
            return rejectWithValue(result.data.message)
        }

        return result.data
    }
)

export const contactUs = createAsyncThunk(
    'subscribe/contactUs',
    async (data: FeedbackPayload, { rejectWithValue }) => {
        const { default: shopify } = await import('../shopify')
        console.log({ data })
        const result = await shopify.post<any>('contact', data)

        if (!result.success) {
            return rejectWithValue(result.message)
        }

        return result.data
    }
)

export const subscribeSlice = createSlice({
    name: 'subscribe',
    initialState,
    reducers: {
        resetError: (state) => {
            state.error = null
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(customSubscribe.pending, (state) => {
                state.loading = true
                state.customSubscribed = false
                state.error = null
                state.customSubscribeError = null
            })
            .addCase(customSubscribe.fulfilled, (state) => {
                state.loading = false
                state.customSubscribed = true
            })
            .addCase(customSubscribe.rejected, (state, action) => {
                state.loading = false
                state.customSubscribed = false
                state.error = action.payload as string
                state.customSubscribeError = action.payload as string
            })
            .addCase(discountSubscribe.pending, (state) => {
                state.loading = true
                state.discountSubscribed = false
                state.error = null
                state.discountSubscribeError = null
            })
            .addCase(discountSubscribe.fulfilled, (state) => {
                state.loading = false
                state.discountSubscribed = true
            })
            .addCase(discountSubscribe.rejected, (state, action) => {
                state.loading = false
                state.discountSubscribed = false
                state.error = action.payload as string
                state.discountSubscribeError = action.payload as string
            })
            .addCase(vipSubscribe.pending, (state) => {
                state.loading = true
                state.vipSubscribed = false
                state.error = null
                state.vipSubscribeError = null
            })
            .addCase(vipSubscribe.fulfilled, (state) => {
                state.loading = false
                state.vipSubscribed = true
            })
            .addCase(vipSubscribe.rejected, (state, action) => {
                state.loading = false
                state.vipSubscribed = false
                state.error = action.payload as string
                state.vipSubscribeError = action.payload as string
            })
            .addCase(contactUs.pending, (state) => {
                state.loading = true
                state.contacted = false
                state.error = null
                state.contactError = null
            })
            .addCase(contactUs.fulfilled, (state) => {
                state.loading = false
                state.contacted = true
            })
            .addCase(contactUs.rejected, (state, action) => {
                state.loading = false
                state.contacted = false
                state.error = action.payload as string
                state.contactError = action.payload as string
            })
    }
})

export const { resetError } = subscribeSlice.actions
export default subscribeSlice
