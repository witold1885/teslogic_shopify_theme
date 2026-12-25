export type CompatibilityPayload = {
    vin: string
    email: string
}

export interface CompatibilityResponse {
    success: boolean
    proceed?: boolean
    boost_available?: boolean
    error?: string
}

export interface CompatibilityAutoResponse {
    success: boolean
    proceed: boolean
    boost_available: boolean
    error?: string
}

export interface CompatibilityManualResponse {
    success: boolean
    error?: string
}
