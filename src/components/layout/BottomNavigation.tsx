
import {
    Home,
    Package,
    History,
    ChartNoAxesCombined,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const menus = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/inventory/products', label: 'Barang', icon: Package },
    { path: '/history', label: 'History', icon: History },
    { path: '/reports', label: 'Laporan', icon: ChartNoAxesCombined },
]

export default function BottomNavigation() {
    return (
        <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-gray-100 z-40">
            <div className="grid grid-cols-4 h-16">
                {menus.map((menu) => {
                    const Icon = menu.icon

                    return (
                        <NavLink
                            key={menu.path}
                            to={menu.path}
                            end={menu.path === '/'}
                            className={({ isActive }) =>
                                `flex flex-col items-center justify-center gap-1 text-[11px] ${isActive
                                    ? 'text-[#087f70] font-semibold'
                                    : 'text-gray-400'
                                }`
                            }
                        >
                            <Icon size={21} />
                            {menu.label}
                        </NavLink>
                    )
                })}
            </div>
        </nav>
    )
}
