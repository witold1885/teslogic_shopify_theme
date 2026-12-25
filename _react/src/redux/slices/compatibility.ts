import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { CompatibilityAutoResponse, CompatibilityManualResponse, CompatibilityPayload, CompatibilityResponse } from '../../types/compatibility'
import { initialState } from '../states/compatibility'

export const checkCompatibility = createAsyncThunk(
    'compatibility/checkCompatibility',
    async (data: CompatibilityPayload, { rejectWithValue }) => {
        const { default: api } = await import('../api')
        const result = await api.post<CompatibilityResponse>('mail/check-compatibility', data)

        if (!result.success) {
            return rejectWithValue(result.message)
        }

        if (!result.data.success) {
            return rejectWithValue(result.data.error)
        }

        return result.data
    }
)

export const checkCompatibilityAuto = createAsyncThunk(
    'compatibility/checkCompatibilityAuto',
    async (data: CompatibilityPayload, { rejectWithValue }) => {
        const { default: api } = await import('../api')
        const result = await api.post<CompatibilityAutoResponse>('mail/compatibility/auto', data)

        if (!result.success) {
            return rejectWithValue(result.message)
        }

        if (!result.data.success) {
            return rejectWithValue(result.data.error)
        }

        return result.data
    }
)

export const checkCompatibilityManual = createAsyncThunk(
    'compatibility/checkCompatibilityManual',
    async (data: CompatibilityPayload, { rejectWithValue }) => {
        const { default: api } = await import('../api')
        const result = await api.post<CompatibilityManualResponse>('mail/compatibility/manual', data)

        if (!result.success) {
            return rejectWithValue(result.message)
        }

        if (!result.data.success) {
            return rejectWithValue(result.data.error)
        }

        return result.data
    }
)

export const compatibilitySlice = createSlice({
    name: 'compatibility',
    initialState,
    reducers: {
        clearCompatibility: (state) => {
            state.checkingCompleted = false
            state.proceed = null
            state.boostAvailable = null
            state.manualCheckingProcessed = null
            state.checkingError = null
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(checkCompatibilityAuto.pending, (state) => {
                state.loading = true
                state.checkingCompleted = false
                state.proceed = null
                state.boostAvailable = null
                state.error = null
                state.checkingError = null
            })
            .addCase(checkCompatibilityAuto.fulfilled, (state, action) => {
                state.loading = false
                state.checkingCompleted = true
                state.proceed = action.payload.proceed
                state.boostAvailable = action.payload.boost_available
                state.checkingError = action.payload.error
            })
            .addCase(checkCompatibilityAuto.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload as string
            })

            .addCase(checkCompatibilityManual.pending, (state) => {
                state.loading = true
                state.manualCheckingProcessed = null
                state.error = null
                state.checkingError = null
            })
            .addCase(checkCompatibilityManual.fulfilled, (state, action) => {
                state.loading = false
                state.manualCheckingProcessed = true
                state.checkingError = action.payload.error
            })
            .addCase(checkCompatibilityManual.rejected, (state, action) => {
                state.loading = false
                state.manualCheckingProcessed = false
                state.error = action.payload as string
            })
    }
})

export const { clearCompatibility } = compatibilitySlice.actions
export default compatibilitySlice
