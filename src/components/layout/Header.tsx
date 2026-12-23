
import { LogOut, Wrench } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

export default function Header() {
    const { user, logout } = useAuth()

    return (
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 md:px-8">
            <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-[#087f70] flex items-center justify-center text-white">
                    <Wrench size={19} />
                </div>

                <div>
                    <h1 className="font-bold text-sm">Workshop Pak Atok</h1>
                    <p className="text-[10px] text-gray-400">
                        Inventory System
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium">{user?.name}</p>
                    <p className="text-xs text-gray-400">Administrator</p>
                </div>

                <button
                    onClick={logout}
                    className="p-2 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-600"
                    title="Logout"
                >
                    <LogOut size={20} />
                </button>
            </div>
        </header>
    )
}
