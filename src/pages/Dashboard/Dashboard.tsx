
import {
    Package,
    AlertTriangle,
    ArrowDownToLine,
    ArrowUpFromLine,
    Wrench,
    ShoppingCart,
    PackagePlus,
    Search,
    ArrowRight,
} from 'lucide-react'

import {
    dashboardStats,
    bestSellingProducts,
    recentActivities,
} from '../../data/mock/dashboard'

import { Link } from 'react-router-dom'

const formatCurrency = (value: number) =>
    new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
    }).format(value)

export default function Dashboard() {
    const stats = [
        {
            label: 'Total Produk',
            value: dashboardStats.totalProducts,
            icon: Package,
            color: 'bg-blue-50 text-blue-600',
        },
        {
            label: 'Total Stok',
            value: dashboardStats.totalStock,
            icon: PackagePlus,
            color: 'bg-teal-50 text-teal-700',
        },
        {
            label: 'Stok Menipis',
            value: dashboardStats.lowStock,
            icon: AlertTriangle,
            color: 'bg-orange-50 text-orange-600',
        },
        {
            label: 'Omzet Hari Ini',
            value: formatCurrency(dashboardStats.todayRevenue),
            icon: ShoppingCart,
            color: 'bg-purple-50 text-purple-600',
        },
    ]

    const quickActions = [
        {
            label: 'Transaksi Servis',
            path: '/transactions/service',
            icon: Wrench,
        },
        {
            label: 'Penjualan',
            path: '/transactions/sales',
            icon: ShoppingCart,
        },
        {
            label: 'Stok Masuk',
            path: '/inventory/stock-in',
            icon: PackagePlus,
        },
        {
            label: 'Cek Stok',
            path: '/inventory/stock-check',
            icon: Search,
        },
    ]

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Dashboard
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                    Ringkasan aktivitas bengkel kamu.
                </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
                {stats.map((stat) => {
                    const Icon = stat.icon

                    return (
                        <div
                            key={stat.label}
                            className="bg-white border border-gray-100 rounded-2xl p-4"
                        >
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                                <Icon size={20} />
                            </div>

                            <p className="text-xs text-gray-500 mt-4">
                                {stat.label}
                            </p>

                            <h2 className="text-xl font-bold text-gray-900 mt-1">
                                {stat.value}
                            </h2>
                        </div>
                    )
                })}
            </div>

            {/* Quick Actions */}
            <section>
                <h2 className="font-semibold text-gray-900 mb-3">
                    Aksi Cepat
                </h2>

                <div className="grid grid-cols-2 gap-3">
                    {quickActions.map((action) => {
                        const Icon = action.icon

                        return (
                            <Link
                                key={action.path}
                                to={action.path}
                                className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-3 hover:border-teal-200 transition"
                            >
                                <div className="w-11 h-11 rounded-xl bg-teal-50 text-[#087f70] flex items-center justify-center">
                                    <Icon size={21} />
                                </div>

                                <span className="text-sm font-medium text-gray-700">
                                    {action.label}
                                </span>
                            </Link>
                        )
                    })}
                </div>
            </section>

            {/* Stock movement */}
            <section className="bg-white border border-gray-100 rounded-2xl p-4">
                <h2 className="font-semibold mb-4">Pergerakan Stok Hari Ini</h2>

                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-green-50 rounded-xl p-3">
                        <div className="flex items-center gap-2 text-green-700">
                            <ArrowDownToLine size={18} />
                            <span className="text-xs font-medium">Barang Masuk</span>
                        </div>
                        <p className="text-2xl font-bold text-green-700 mt-2">
                            +{dashboardStats.todayStockIn}
                        </p>
                    </div>

                    <div className="bg-red-50 rounded-xl p-3">
                        <div className="flex items-center gap-2 text-red-600">
                            <ArrowUpFromLine size={18} />
                            <span className="text-xs font-medium">Barang Keluar</span>
                        </div>
                        <p className="text-2xl font-bold text-red-600 mt-2">
                            -{dashboardStats.todayStockOut}
                        </p>
                    </div>
                </div>
            </section>

            {/* Best selling */}
            <section className="bg-white border border-gray-100 rounded-2xl p-4">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="font-semibold">Produk Terlaris</h2>

                    <Link
                        to="/reports"
                        className="text-xs text-[#087f70] font-semibold flex items-center gap-1"
                    >
                        Lihat semua <ArrowRight size={14} />
                    </Link>
                </div>

                <div className="space-y-4">
                    {bestSellingProducts.slice(0, 3).map((product) => (
                        <div key={product.id}>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="font-medium">{product.name}</span>
                                <span className="text-gray-500">
                                    {product.sold} terjual
                                </span>
                            </div>

                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-[#087f70] rounded-full"
                                    style={{
                                        width: `${product.sold / bestSellingProducts[0].sold * 100}%`,
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Recent activities */}
            <section className="bg-white border border-gray-100 rounded-2xl p-4">
                <h2 className="font-semibold mb-4">Aktivitas Terakhir</h2>

                <div className="divide-y divide-gray-100">
                    {recentActivities.map((activity) => (
                        <div
                            key={activity.id}
                            className="py-3 flex items-center justify-between"
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${activity.type === 'IN'
                                        ? 'bg-green-50 text-green-600'
                                        : 'bg-red-50 text-red-600'
                                    }`}>
                                    {activity.type === 'IN'
                                        ? <ArrowDownToLine size={18} />
                                        : <ArrowUpFromLine size={18} />}
                                </div>

                                <div>
                                    <p className="text-sm font-medium">
                                        {activity.name}
                                    </p>
                                    <p className="text-xs text-gray-400">
                                        {activity.description}
                                    </p>
                                </div>
                            </div>

                            <div className="text-right">
                                <p className={`text-sm font-semibold ${activity.type === 'IN'
                                        ? 'text-green-600'
                                        : 'text-red-600'
                                    }`}>
                                    {activity.type === 'IN' ? '+' : '-'}
                                    {activity.quantity}
                                </p>
                                <p className="text-xs text-gray-400">
                                    {activity.time}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
