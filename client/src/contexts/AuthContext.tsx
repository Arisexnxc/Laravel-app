import {
    createContext,
    useContext,
    useEffect,
    useState,
    type FC,
    type ReactNode
} from "react"

import type { RegisterPayload, UserDetails } from "../interfaces/AuthInterface"
import AuthService from "../services/AuthService"

interface AuthContextType {
    user: UserDetails | null
    loading: boolean
    login: (username: string, password: string) => Promise<void>
    register: (payload: RegisterPayload) => Promise<void>
    logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<UserDetails | null>(null)

    const [loading, setLoading] = useState(true)

    const login = async (username: string, password: string) => {
        try {
            const res = await AuthService.login({ username, password })

            if (res.status === 200) {
                localStorage.setItem("token", res.data.token)

                setUser(res.data.user)
            } else {
                console.error(
                    "Unexpected status error occurred during logging user in:",
                    res.status
                )
            }
        } catch (error) {
            console.error(
                "Unexpected server error occurred during logging user in:",
                error
            )

            throw error
        }
    }

    const register = async (payload: RegisterPayload) => {
        try {
            const res = await AuthService.register(payload)

            if (res.status === 200 || res.status === 201) {
                localStorage.setItem("token", res.data.token)

                setUser(res.data.user)
            } else {
                console.error(
                    "Unexpected status error occurred during registration:",
                    res.status
                )
            }
        } catch (error) {
            console.error(
                "Unexpected server error occurred during registration:",
                error
            )

            throw error
        }
    }

    const logout = async () => {
        try {
            const res = await AuthService.logout()

            if (res.status === 200) {
                localStorage.removeItem("token")

                setUser(null)
            } else {
                console.error(
                    "Unexpected status error occurred during logging user out:",
                    res.status
                )
            }
        } catch (error) {
            console.error(
                "Unexpected server error occurred during logging user out:",
                error
            )

            throw error
        }
    }

    const checkAuth = async () => {
        try {
            setLoading(true)

            const token = localStorage.getItem("token")

            if (token) {
                const res = await AuthService.me()

                if (res.status === 200) {
                    setUser(res.data.user)
                } else {
                    localStorage.removeItem("token")

                    setUser(null)

                    console.error(
                        "Unexpected status error occurred during checking authentication:",
                        res.status
                    )
                }
            } else {
                setUser(null)
            }
        } catch (error) {
            localStorage.removeItem("token")

            setUser(null)

            console.error(
                "Unexpected server error occurred during checking authentication:",
                error
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        checkAuth()
    }, [])

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider")
    }

    return context
}