
import { useState, type FormEvent } from 'react'
import {
    Eye,
    EyeOff,
    Wrench,
    ArrowRight,
    ShieldCheck,
    Package,
    ClipboardList,
} from 'lucide-react'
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
        <div className="min-h-screen bg-[#f5f8f7] flex items-center justify-center p-4 sm:p-6">

            <div className="w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl shadow-gray-200/60 border border-gray-100">

                <div className="grid lg:grid-cols-2">

                    {/* Left - Branding */}
                    <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#087f70] p-12 text-white">

                        {/* Decorative circles */}
                        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
                        <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-white/10" />
                        <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-white/5" />

                        <div className="relative z-10">
                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#087f70] shadow-lg">
                                    <Wrench size={25} />
                                </div>

                                <div>
                                    <h1 className="text-xl font-bold">
                                        Workshop Atok
                                    </h1>
                                    <p className="text-xs text-white/70">
                                        Workshop Management System
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative z-10 my-12">
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium">
                                <span className="h-2 w-2 rounded-full bg-green-300" />
                                Smart Workshop Management
                            </div>

                            <h2 className="text-4xl font-bold leading-tight">
                                Manage Your
                                <br />
                                Workshop
                                <br />
                                <span className="text-emerald-200">
                                    More Easily.
                                </span>
                            </h2>

                            <p className="mt-5 max-w-sm text-sm leading-7 text-white/75">
                                Kelola stok sparepart, transaksi penjualan,
                                dan aktivitas service dalam satu sistem
                                yang praktis dan terorganisir.
                            </p>

                            {/* Feature cards */}
                            <div className="mt-9 space-y-3">
                                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 p-3">
                                    <div className="rounded-lg bg-white/15 p-2">
                                        <Package size={19} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold">
                                            Inventory Management
                                        </p>
                                        <p className="text-xs text-white/65">
                                            Pantau stok sparepart dengan mudah
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 p-3">
                                    <div className="rounded-lg bg-white/15 p-2">
                                        <ClipboardList size={19} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold">
                                            Service & Sales
                                        </p>
                                        <p className="text-xs text-white/65">
                                            Catat setiap transaksi bengkel
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative z-10 flex items-center justify-between text-xs text-white/60">
                            <span>© 2026 Workshop Atok</span>
                            <span>Making Workshop Management Simpler</span>
                        </div>
                    </div>

                    {/* Right - Login form */}
                    <div className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-14 lg:py-16">

                        {/* Mobile branding */}
                        <div className="mb-10 flex flex-col items-center text-center lg:hidden">
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#087f70] text-white shadow-lg shadow-teal-900/15">
                                <Wrench size={30} />
                            </div>

                            <h1 className="text-2xl font-bold text-gray-900">
                                Workshop Atok
                            </h1>

                            <p className="mt-1 text-sm text-gray-500">
                                Workshop Management System
                            </p>
                        </div>

                        <div className="mb-8">
                            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-[#087f70]">
                                <ShieldCheck size={14} />
                                Secure Login
                            </div>

                            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                                Welcome back!
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Silakan masuk menggunakan akun Anda
                                untuk mengakses dashboard workshop.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Username
                                </label>

                                <input
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#087f70] focus:bg-white focus:ring-4 focus:ring-emerald-50"
                                    placeholder="Masukkan username"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Password
                                </label>

                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 pr-12 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#087f70] focus:bg-white focus:ring-4 focus:ring-emerald-50"
                                        placeholder="Masukkan password"
                                        required
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#087f70]"
                                    >
                                        {showPassword
                                            ? <EyeOff size={19} />
                                            : <Eye size={19} />}
                                    </button>
                                </div>
                            </div>

                            {error && (
                                <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#087f70] py-3.5 font-semibold text-white shadow-lg shadow-teal-900/10 transition hover:bg-[#06695d] active:scale-[0.99]"
                            >
                                Login to Dashboard
                                <ArrowRight
                                    size={18}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </button>
                        </form>

                        <div className="mt-9 border-t border-gray-100 pt-6 text-center">
                            <p className="text-xs text-gray-400">
                                Workshop Atok · Inventory Management
                            </p>
                            <p className="mt-1 text-xs text-gray-300">
                                Version 1.0.0
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
