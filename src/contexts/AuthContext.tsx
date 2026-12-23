
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from 'react'

interface User {
    username: string
    name: string
}

interface AuthContextType {
    user: User | null
    isAuthenticated: boolean
    isReady: boolean
    login: (username: string, password: string) => boolean
    logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const STORAGE_KEY = 'workshop_auth'

const MOCK_USER = {
    username: 'admin',
    password: 'admin123',
    name: 'Administrator',
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isReady, setIsReady] = useState(false)

    useEffect(() => {
        const savedUser = localStorage.getItem(STORAGE_KEY)

        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser))
            } catch {
                localStorage.removeItem(STORAGE_KEY)
            }
        }

        setIsReady(true)
    }, [])

    const login = (username: string, password: string) => {
        if (
            username !== MOCK_USER.username ||
            password !== MOCK_USER.password
        ) {
            return false
        }

        const userData: User = {
            username: MOCK_USER.username,
            name: MOCK_USER.name,
        }

        setUser(userData)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))

        return true
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem(STORAGE_KEY)
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                isReady,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error('useAuth must be used inside AuthProvider')
    }

    return context
}
