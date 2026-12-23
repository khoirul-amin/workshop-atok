
import { useState, type FormEvent } from 'react'
import { Eye, EyeOff, Wrench } from 'lucide-react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

export default function Login() {
    const { login, isAuthenticated } = useAuth()

    const [username, setUsername] = useState('admin')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')

    if (isAuthenticated) {
        return <Navigate to="/" replace />
    }

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        setError('')

        const success = login(username, password)

        if (!success) {
            setError('Username atau password salah.')
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f5f7f6] px-5">
            <div className="w-full max-w-sm">
                <div className="text-center mb-9">
                    <div className="w-16 h-16 rounded-2xl bg-[#087f70] flex items-center justify-center mx-auto mb-4 shadow-lg shadow-teal-900/15">
                        <Wrench size={30} className="text-white" />
                    </div>

                    <h1 className="text-2xl font-bold text-gray-900">
                        Workshop
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Inventory Management System
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                >
                    <h2 className="text-xl font-semibold mb-1">
                        Welcome back!
                    </h2>
                    <p className="text-sm text-gray-500 mb-6">
                        Silakan login untuk melanjutkan.
                    </p>

                    <div className="mb-4">
                        <label className="text-sm font-medium block mb-2">
                            Username
                        </label>

                        <input
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#087f70] focus:ring-2 focus:ring-teal-50"
                            placeholder="Masukkan username"
                            required
                        />
                    </div>

                    <div className="mb-5">
                        <label className="text-sm font-medium block mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-12 outline-none focus:border-[#087f70] focus:ring-2 focus:ring-teal-50"
                                placeholder="Masukkan password"
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                            >
                                {showPassword
                                    ? <EyeOff size={19} />
                                    : <Eye size={19} />}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-[#087f70] hover:bg-[#06695d] text-white font-semibold py-3 rounded-xl transition"
                    >
                        Login
                    </button>

                    <p className="text-xs text-gray-400 text-center mt-5">
                        Workshop Inventory v1.0
                    </p>
                </form>
            </div>
        </div>
    )
}
