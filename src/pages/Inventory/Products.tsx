
import { useMemo, useEffect, useState } from 'react'
import {
    Search,
    Plus,
    Package,
    Pencil,
    Trash2,
    X,
} from 'lucide-react'

interface Product {
    id: string
    name: string
    sellingPrice: number
    stock: number
    shelfLocation: string
    image?: string
}

const initialProducts: Product[] = [
    {
        id: '1',
        name: 'Oli MPX 2',
        sellingPrice: 58000,
        stock: 12,
        shelfLocation: 'A1',
    },
    {
        id: '2',
        name: 'Busi NGK',
        sellingPrice: 18000,
        stock: 3,
        shelfLocation: 'A2',
    },
    {
        id: '3',
        name: 'Kampas Rem Depan',
        sellingPrice: 45000,
        stock: 0,
        shelfLocation: 'B1',
    },
    {
        id: '4',
        name: 'Oli Gardan',
        sellingPrice: 22000,
        stock: 8,
        shelfLocation: 'A1',
    },
]

export default function Products() {
    const [products, setProducts] = useState<Product[]>(() => {
        try {
            const saved = localStorage.getItem('workshop_products')
            return saved ? JSON.parse(saved) : initialProducts
        } catch {
            return initialProducts
        }
    })
    const [search, setSearch] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [editingProduct, setEditingProduct] = useState<Product | null>(null)

    useEffect(() => {
        localStorage.setItem('workshop_products', JSON.stringify(products))
    }, [products])

    const [form, setForm] = useState({
        name: '',
        sellingPrice: '',
        shelfLocation: '',
        image: '',
    })

    const filteredProducts = useMemo(() => {
        return products.filter((product) =>
            product.name.toLowerCase().includes(search.toLowerCase())
        )
    }, [products, search])

    const formatRupiah = (value: number) =>
        new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0,
        }).format(value)

    const openAddForm = () => {
        setEditingProduct(null)
        setForm({
            name: '',
            sellingPrice: '',
            shelfLocation: '',
            image: '',
        })
        setShowForm(true)
    }

    const openEditForm = (product: Product) => {
        setEditingProduct(product)
        setForm({
            name: product.name,
            sellingPrice: String(product.sellingPrice),
            shelfLocation: product.shelfLocation,
            image: product.image ?? '',
        })
        setShowForm(true)
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const productData = {
            name: form.name.trim(),
            sellingPrice: Number(form.sellingPrice),
            shelfLocation: form.shelfLocation.trim(),
            image: form.image.trim(),
        }

        if (!productData.name || productData.sellingPrice <= 0) {
            return
        }

        if (editingProduct) {
            setProducts((current) =>
                current.map((product) =>
                    product.id === editingProduct.id
                        ? { ...product, ...productData }
                        : product
                )
            )
        } else {
            const newProduct: Product = {
                id: crypto.randomUUID(),
                ...productData,
                stock: 0,
            }

            setProducts((current) => [newProduct, ...current])
        }

        setShowForm(false)
    }

    const handleDelete = (id: string) => {
        const confirmed = window.confirm('Yakin ingin menghapus barang ini?')

        if (confirmed) {
            setProducts((current) =>
                current.filter((product) => product.id !== id)
            )
        }
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Data Barang
                    </h1>
                    <p className="text-sm text-gray-500">
                        Kelola daftar sparepart bengkel.
                    </p>
                </div>

                <button
                    onClick={openAddForm}
                    className="flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-800"
                >
                    <Plus size={18} />
                    Tambah Barang
                </button>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-gray-200 bg-white p-4">
                    <p className="text-sm text-gray-500">Total Barang</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900">
                        {products.length}
                    </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-4">
                    <p className="text-sm text-gray-500">Stok Menipis</p>
                    <p className="mt-1 text-2xl font-bold text-orange-600">
                        {products.filter((p) => p.stock > 0 && p.stock <= 5).length}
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
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Cari nama barang..."
                    className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-teal-600"
                />
            </div>

            {/* Product List */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <div className="border-b border-gray-100 px-4 py-4">
                    <h2 className="font-semibold text-gray-900">
                        Daftar Sparepart
                    </h2>
                </div>

                {filteredProducts.length === 0 ? (
                    <div className="p-10 text-center">
                        <Package className="mx-auto text-gray-300" size={36} />
                        <p className="mt-3 text-sm text-gray-500">
                            Barang tidak ditemukan.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {filteredProducts.map((product) => (
                            <div
                                key={product.id}
                                className="flex items-center gap-3 p-4"
                            >
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100">
                                    {product.image ? (
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <Package className="text-gray-400" size={24} />
                                    )}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <h3 className="truncate font-semibold text-gray-900">
                                        {product.name}
                                    </h3>
                                    <p className="text-sm text-teal-700">
                                        {formatRupiah(product.sellingPrice)}
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Rak {product.shelfLocation || '-'} · Stok: {product.stock}
                                    </p>

                                    {product.stock === 0 && (
                                        <span className="mt-1 inline-block rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-600">
                                            Habis
                                        </span>
                                    )}

                                    {product.stock > 0 && product.stock <= 5 && (
                                        <span className="mt-1 inline-block rounded-md bg-orange-50 px-2 py-1 text-xs font-medium text-orange-600">
                                            Stok menipis
                                        </span>
                                    )}
                                </div>

                                <div className="flex shrink-0 gap-1">
                                    <button
                                        onClick={() => openEditForm(product)}
                                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                                        aria-label="Edit barang"
                                    >
                                        <Pencil size={17} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(product.id)}
                                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                                        aria-label="Hapus barang"
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4">
                    <div className="max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5 sm:max-w-lg sm:rounded-2xl">
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-gray-900">
                                {editingProduct ? 'Edit Barang' : 'Tambah Barang'}
                            </h2>
                            <button
                                onClick={() => setShowForm(false)}
                                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Nama Barang
                                </label>
                                <input
                                    required
                                    value={form.name}
                                    onChange={(e) =>
                                        setForm({ ...form, name: e.target.value })
                                    }
                                    placeholder="Contoh: Oli MPX 2"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-teal-600"
                                />
                            </div>

                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Harga Jual
                                </label>
                                <input
                                    required
                                    type="number"
                                    min="1"
                                    value={form.sellingPrice}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            sellingPrice: e.target.value,
                                        })
                                    }
                                    placeholder="Contoh: 58000"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-teal-600"
                                />
                            </div>

                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Lokasi Rak
                                </label>
                                <input
                                    value={form.shelfLocation}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            shelfLocation: e.target.value,
                                        })
                                    }
                                    placeholder="Contoh: A1"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-teal-600"
                                />
                            </div>

                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    URL Gambar (opsional)
                                </label>
                                <input
                                    type="url"
                                    value={form.image}
                                    onChange={(e) =>
                                        setForm({ ...form, image: e.target.value })
                                    }
                                    placeholder="https://..."
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-teal-600"
                                />
                            </div>

                            <p className="text-xs text-gray-500">
                                Barang baru otomatis memiliki stok 0. Penambahan stok akan dilakukan melalui menu Stok Masuk.
                            </p>

                            <div className="flex gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-800"
                                >
                                    Simpan Barang
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
