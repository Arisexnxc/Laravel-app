export interface UserDetails {
    user_id: number
    first_name: string
    middle_name?: string
    last_name: string
    suffix_name?: string
    gender: {
        gender_id: number
        gender: string
    }
    birth_date: string
    age: string | number
    username: string
}
export interface LoginCredentialsErrorFields {
    username?: string[]
    password?: string[]
}

export interface RegisterPayload {
    first_name: string
    middle_name: string
    last_name: string
    suffix_name: string
    gender: string
    birth_date: string
    username: string
    password: string
    password_confirmation: string
}

export type RegisterFieldErrors = Partial<
    Record<keyof RegisterPayload, string[]>
>