
import { useMemo, useState } from 'react'
import {
    History as HistoryIcon,
    Search,
    ArrowDownToLine,
    ArrowUpFromLine,
    Wrench,
    ShoppingCart,
    CalendarDays,
    Package,
} from 'lucide-react'

interface StockInRecord {
    id: string
    productId: string
    productName: string
    quantity: number
    purchasePrice: number
    supplier: string
    note: string
    date: string
}

type ActivityType = 'all' | 'stock_in' | 'stock_out' | 'sale' | 'service'

interface Activity {
    id: string
    type: Exclude<ActivityType, 'all'>
    title: string
    description: string
    quantity: number
    date: string
    note?: string
}

const STOCK_IN_KEY = 'workshop_stock_in'

function getStockInRecords(): StockInRecord[] {
    try {
        return JSON.parse(localStorage.getItem(STOCK_IN_KEY) || '[]')
    } catch {
        return []
    }
}

export default function History({ title }: { title: string }) {
    const [records] = useState<StockInRecord[]>(getStockInRecords)
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState<ActivityType>('all')

    // Convert stock-in records into activity records.
    const activities: Activity[] = records.map((record) => ({
        id: record.id,
        type: 'stock_in',
        title: record.productName,
        description: record.supplier || 'Supplier tidak dicatat',
        quantity: record.quantity,
        date: record.date,
        note: record.note,
    }))

    const filteredActivities = useMemo(() => {
        return activities
            .filter((activity) => {
                const matchesSearch =
                    activity.title.toLowerCase().includes(search.toLowerCase()) ||
                    activity.description.toLowerCase().includes(search.toLowerCase())

                const matchesFilter =
                    filter === 'all' || activity.type === filter

                return matchesSearch && matchesFilter
            })
            .sort(
                (a, b) =>
                    new Date(b.date).getTime() -
                    new Date(a.date).getTime()
            )
    }, [activities, search, filter])

    const formatDate = (date: string) => {
        return new Date(date).toLocaleString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        })
    }

    const formatRupiah = (value: number) =>
        new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0,
        }).format(value)

    const totalStockIn = records.reduce(
        (total, record) => total + record.quantity,
        0
    )

    const filters: {
        label: string
        value: ActivityType
        icon: typeof HistoryIcon
    }[] = [
            { label: 'Semua', value: 'all', icon: HistoryIcon },
            { label: 'Stok Masuk', value: 'stock_in', icon: ArrowDownToLine },
            { label: 'Stok Keluar', value: 'stock_out', icon: ArrowUpFromLine },
            { label: 'Penjualan', value: 'sale', icon: ShoppingCart },
            { label: 'Servis', value: 'service', icon: Wrench },
        ]

    const getActivityStyle = (type: Activity['type']) => {
        switch (type) {
            case 'stock_in':
                return {
                    label: 'Stok Masuk',
                    color: 'bg-green-50 text-green-700',
                    icon: ArrowDownToLine,
                }
            case 'stock_out':
                return {
                    label: 'Stok Keluar',
                    color: 'bg-orange-50 text-orange-700',
                    icon: ArrowUpFromLine,
                }
            case 'sale':
                return {
                    label: 'Penjualan',
                    color: 'bg-blue-50 text-blue-700',
                    icon: ShoppingCart,
                }
            case 'service':
                return {
                    label: 'Servis',
                    color: 'bg-purple-50 text-purple-700',
                    icon: Wrench,
                }
        }
    }

    return (
        <div className="space-y-6 pb-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Riwayat Aktivitas
                </h1>
                <p className="text-sm text-gray-500">
                    Pantau seluruh aktivitas operasional bengkel.
                </p>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-gray-200 bg-white p-4">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                        <HistoryIcon size={21} />
                    </div>
                    <p className="text-sm text-gray-500">Total Aktivitas</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900">
                        {activities.length}
                    </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-4">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-700">
                        <ArrowDownToLine size={21} />
                    </div>
                    <p className="text-sm text-gray-500">Unit Stok Masuk</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900">
                        {totalStockIn}
                    </p>
                </div>
            </div>

            {/* Search */}
            <div className="relative">
                <Search
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Cari barang atau supplier..."
                    className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-teal-600"
                />
            </div>

            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto pb-1">
                {filters.map((item) => {
                    const Icon = item.icon

                    return (
                        <button
                            key={item.value}
                            onClick={() => setFilter(item.value)}
                            className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${filter === item.value
                                    ? 'bg-teal-700 text-white'
                                    : 'border border-gray-200 bg-white text-gray-600'
                                }`}
                        >
                            <Icon size={16} />
                            {item.label}
                        </button>
                    )
                })}
            </div>

            {/* Activity List */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <div className="border-b border-gray-100 p-4">
                    <h2 className="font-bold text-gray-900">
                        Daftar Aktivitas
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                        {filteredActivities.length} aktivitas ditemukan
                    </p>
                </div>

                {filteredActivities.length === 0 ? (
                    <div className="p-10 text-center">
                        <Package
                            size={36}
                            className="mx-auto text-gray-300"
                        />
                        <p className="mt-3 font-medium text-gray-700">
                            Belum ada aktivitas
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                            Riwayat akan muncul setelah ada transaksi yang tercatat.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {filteredActivities.map((activity) => {
                            const style = getActivityStyle(activity.type)
                            const Icon = style.icon

                            const record = records.find(
                                (item) => item.id === activity.id
                            )

                            return (
                                <div key={activity.id} className="p-4">
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
                                            <Icon size={21} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="font-semibold text-gray-900">
                                                    {activity.title}
                                                </h3>
                                                <span className={`rounded-md px-2 py-1 text-xs font-medium ${style.color}`}>
                                                    {style.label}
                                                </span>
                                            </div>

                                            <p className="mt-1 text-xs text-gray-500">
                                                {activity.description}
                                            </p>

                                            <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-400">
                                                <CalendarDays size={14} />
                                                {formatDate(activity.date)}
                                            </div>

                                            {activity.note && (
                                                <p className="mt-2 text-xs text-gray-500">
                                                    Catatan: {activity.note}
                                                </p>
                                            )}

                                            {record && record.purchasePrice > 0 && (
                                                <p className="mt-2 text-xs text-gray-500">
                                                    Harga beli: {formatRupiah(record.purchasePrice)}
                                                </p>
                                            )}
                                        </div>

                                        <div className="shrink-0 text-right">
                                            <p className="font-bold text-green-700">
                                                +{activity.quantity}
                                            </p>
                                            <p className="text-xs text-gray-400">
                                                unit
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>

            <p className="text-center text-xs text-gray-400">
                Riwayat aktivitas disimpan terpisah dari data master barang.
            </p>
        </div>
    )
}
