
import {
    Home,
    Package,
    Wrench,
    ShoppingCart,
    PackagePlus,
    History,
    ChartNoAxesCombined,
    Search,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const menus = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/transactions/service', label: 'Servis', icon: Wrench },
    { path: '/transactions/sales', label: 'Penjualan', icon: ShoppingCart },
    { path: '/inventory/products', label: 'Data Barang', icon: Package },
    { path: '/inventory/stock-in', label: 'Stok Masuk', icon: PackagePlus },
    { path: '/inventory/stock-check', label: 'Cek Stok', icon: Search },
    { path: '/history', label: 'History Stok', icon: History },
    { path: '/reports', label: 'Laporan', icon: ChartNoAxesCombined },
]

export default function AppSidebar() {
    return (
        <aside className="hidden md:block w-64 bg-white border-r border-gray-100 min-h-[calc(100vh-64px)] p-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                Menu utama
            </p>

            <nav className="space-y-1">
                {menus.map((menu) => {
                    const Icon = menu.icon

                    return (
                        <NavLink
                            key={menu.path}
                            to={menu.path}
                            end={menu.path === '/'}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition ${isActive
                                    ? 'bg-teal-50 text-[#087f70] font-semibold'
                                    : 'text-gray-600 hover:bg-gray-50'
                                }`
                            }
                        >
                            <Icon size={19} />
                            {menu.label}
                        </NavLink>
                    )
                })}
            </nav>
        </aside>
    )
}
