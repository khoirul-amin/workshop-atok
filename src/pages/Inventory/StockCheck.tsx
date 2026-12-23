
import { useMemo, useState } from 'react'
import {
    Search,
    Package,
    AlertTriangle,
    PackageCheck,
    PackageX,
    MapPin,
    RefreshCw,
} from 'lucide-react'

interface Product {
    id: string
    name: string
    sellingPrice: number
    stock: number
    shelfLocation: string
    image?: string
}

type StockFilter = 'all' | 'available' | 'low' | 'empty'

const PRODUCT_KEY = 'workshop_products'

const initialProducts: Product[] = [
    { id: '1', name: 'Oli MPX 2', sellingPrice: 58000, stock: 12, shelfLocation: 'A1' },
    { id: '2', name: 'Busi NGK', sellingPrice: 18000, stock: 3, shelfLocation: 'A2' },
    { id: '3', name: 'Kampas Rem Depan', sellingPrice: 45000, stock: 0, shelfLocation: 'B1' },
    { id: '4', name: 'Oli Gardan', sellingPrice: 22000, stock: 8, shelfLocation: 'A1' },
]

function getProducts(): Product[] {
    try {
        const saved = localStorage.getItem(PRODUCT_KEY)
        return saved ? JSON.parse(saved) : initialProducts
    } catch {
        return initialProducts
    }
}

export default function StockCheck({ title }: { title: string }) {
    const [products, setProducts] = useState<Product[]>(getProducts)
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState<StockFilter>('all')

    const refreshStock = () => {
        setProducts(getProducts())
    }

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchesSearch =
                product.name.toLowerCase().includes(search.toLowerCase()) ||
                product.shelfLocation.toLowerCase().includes(search.toLowerCase())

            let matchesFilter = true

            if (filter === 'available') {
                matchesFilter = product.stock > 5
            } else if (filter === 'low') {
                matchesFilter = product.stock > 0 && product.stock <= 5
            } else if (filter === 'empty') {
                matchesFilter = product.stock === 0
            }

            return matchesSearch && matchesFilter
        })
    }, [products, search, filter])

    const totalStock = products.reduce(
        (total, product) => total + product.stock,
        0
    )

    const lowStock = products.filter(
        (product) => product.stock > 0 && product.stock <= 5
    ).length

    const emptyStock = products.filter(
        (product) => product.stock === 0
    ).length

    const getStockStatus = (stock: number) => {
        if (stock === 0) {
            return {
                label: 'Habis',
                color: 'bg-red-50 text-red-600',
                icon: <PackageX size={16} />,
            }
        }

        if (stock <= 5) {
            return {
                label: 'Menipis',
                color: 'bg-orange-50 text-orange-600',
                icon: <AlertTriangle size={16} />,
            }
        }

        return {
            label: 'Aman',
            color: 'bg-green-50 text-green-700',
            icon: <PackageCheck size={16} />,
        }
    }

    const filters: { label: string; value: StockFilter; count: number }[] = [
        { label: 'Semua', value: 'all', count: products.length },
        {
            label: 'Aman',
            value: 'available',
            count: products.filter((p) => p.stock > 5).length,
        },
        { label: 'Menipis', value: 'low', count: lowStock },
        { label: 'Habis', value: 'empty', count: emptyStock },
    ]

    return (
        <div className="space-y-6 pb-6">
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        {title}
                    </h1>
                    <p className="text-sm text-gray-500">
                        Pantau ketersediaan sparepart bengkel.
                    </p>
                </div>

                <button
                    onClick={refreshStock}
                    className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                    <RefreshCw size={17} />
                    <span className="hidden sm:inline">Refresh</span>
                </button>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-gray-200 bg-white p-4">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Package size={21} />
                    </div>
                    <p className="text-sm text-gray-500">Jenis Barang</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900">
                        {products.length}
                    </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-4">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                        <PackageCheck size={21} />
                    </div>
                    <p className="text-sm text-gray-500">Total Unit Stok</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900">
                        {totalStock}
                    </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-4">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                        <AlertTriangle size={21} />
                    </div>
                    <p className="text-sm text-gray-500">Stok Menipis</p>
                    <p className="mt-1 text-2xl font-bold text-orange-600">
                        {lowStock}
                    </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-4">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
                        <PackageX size={21} />
                    </div>
                    <p className="text-sm text-gray-500">Stok Habis</p>
                    <p className="mt-1 text-2xl font-bold text-red-600">
                        {emptyStock}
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
                    placeholder="Cari nama barang atau lokasi rak..."
                    className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-teal-600"
                />
            </div>

            {/* Filter */}
            <div className="flex gap-2 overflow-x-auto pb-1">
                {filters.map((item) => (
                    <button
                        key={item.value}
                        onClick={() => setFilter(item.value)}
                        className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${filter === item.value
                            ? 'bg-teal-700 text-white'
                            : 'border border-gray-200 bg-white text-gray-600'
                            }`}
                    >
                        {item.label}
                        <span
                            className={`rounded-md px-1.5 py-0.5 text-xs ${filter === item.value
                                ? 'bg-white/20 text-white'
                                : 'bg-gray-100 text-gray-600'
                                }`}
                        >
                            {item.count}
                        </span>
                    </button>
                ))}
            </div>

            {/* Product List */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <div className="border-b border-gray-100 p-4">
                    <h2 className="font-bold text-gray-900">
                        Daftar Ketersediaan Barang
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                        Menampilkan {filteredProducts.length} barang
                    </p>
                </div>

                {filteredProducts.length === 0 ? (
                    <div className="p-10 text-center">
                        <Package
                            size={36}
                            className="mx-auto text-gray-300"
                        />
                        <p className="mt-3 text-sm text-gray-500">
                            Barang tidak ditemukan.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {filteredProducts.map((product) => {
                            const status = getStockStatus(product.stock)

                            return (
                                <div
                                    key={product.id}
                                    className="flex items-center gap-3 p-4"
                                >
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100">
                                        {product.image ? (
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <Package
                                                size={22}
                                                className="text-gray-400"
                                            />
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="truncate font-semibold text-gray-900">
                                            {product.name}
                                        </h3>

                                        <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                                            <MapPin size={13} />
                                            Rak {product.shelfLocation || '-'}
                                        </div>

                                        <div className="mt-2 flex items-center gap-1.5">
                                            <span className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ${status.color}`}>
                                                {status.icon}
                                                {status.label}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="shrink-0 text-right">
                                        <p className="text-2xl font-bold text-gray-900">
                                            {product.stock}
                                        </p>
                                        <p className="text-xs text-gray-400">
                                            unit
                                        </p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>

            <p className="text-center text-xs text-gray-400">
                Data stok mengikuti catatan persediaan terakhir.
            </p>
        </div>
    )
}
