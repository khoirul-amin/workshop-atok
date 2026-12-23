
import { useState } from 'react'
import {
    PackagePlus,
    ArrowDownToLine,
    Search,
    CalendarDays,
} from 'lucide-react'

interface Product {
    id: string
    name: string
    sellingPrice: number
    stock: number
    shelfLocation: string
    image?: string
}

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

const PRODUCT_KEY = 'workshop_products'
const STOCK_IN_KEY = 'workshop_stock_in'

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

function getRecords(): StockInRecord[] {
    try {
        return JSON.parse(localStorage.getItem(STOCK_IN_KEY) || '[]')
    } catch {
        return []
    }
}

export default function StockIn({ title }: { title: string }) {
    const [products, setProducts] = useState<Product[]>(getProducts)
    const [records, setRecords] = useState<StockInRecord[]>(getRecords)

    const [form, setForm] = useState({
        productId: '',
        quantity: '',
        purchasePrice: '',
        supplier: '',
        note: '',
    })

    const [search, setSearch] = useState('')

    const selectedProduct = products.find(
        (product) => product.id === form.productId
    )

    const formatRupiah = (value: number) =>
        new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0,
        }).format(value)

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const quantity = Number(form.quantity)
        const purchasePrice = Number(form.purchasePrice) || 0

        if (!selectedProduct || quantity <= 0 || !Number.isInteger(quantity)) {
            return
        }

        const updatedProducts = products.map((product) =>
            product.id === selectedProduct.id
                ? { ...product, stock: product.stock + quantity }
                : product
        )

        const newRecord: StockInRecord = {
            id: crypto.randomUUID(),
            productId: selectedProduct.id,
            productName: selectedProduct.name,
            quantity,
            purchasePrice,
            supplier: form.supplier.trim(),
            note: form.note.trim(),
            date: new Date().toISOString(),
        }

        const updatedRecords = [newRecord, ...records]

        setProducts(updatedProducts)
        setRecords(updatedRecords)

        localStorage.setItem(PRODUCT_KEY, JSON.stringify(updatedProducts))
        localStorage.setItem(STOCK_IN_KEY, JSON.stringify(updatedRecords))

        setForm({
            productId: '',
            quantity: '',
            purchasePrice: '',
            supplier: '',
            note: '',
        })

        alert('Stok berhasil ditambahkan!')
    }

    const filteredRecords = records.filter((record) =>
        record.productName.toLowerCase().includes(search.toLowerCase())
    )

    const totalItems = records.reduce(
        (total, record) => total + record.quantity,
        0
    )

    return (
        <div className="space-y-6 pb-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    {title}
                </h1>
                <p className="text-sm text-gray-500">
                    Catat penambahan stok sparepart.
                </p>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-gray-200 bg-white p-4">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                        <PackagePlus size={21} />
                    </div>
                    <p className="text-sm text-gray-500">Total Transaksi</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900">
                        {records.length}
                    </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-4">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-700">
                        <ArrowDownToLine size={21} />
                    </div>
                    <p className="text-sm text-gray-500">Barang Masuk</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900">
                        {totalItems}
                    </p>
                </div>
            </div>

            {/* Form */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
                <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                        <PackagePlus size={23} />
                    </div>
                    <div>
                        <h2 className="font-bold text-gray-900">
                            Input Barang Masuk
                        </h2>
                        <p className="text-xs text-gray-500">
                            Isi detail penambahan stok.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Pilih Barang
                        </label>
                        <select
                            required
                            value={form.productId}
                            onChange={(e) =>
                                setForm({ ...form, productId: e.target.value })
                            }
                            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600"
                        >
                            <option value="">Pilih sparepart...</option>
                            {products.map((product) => (
                                <option key={product.id} value={product.id}>
                                    {product.name} (Stok: {product.stock})
                                </option>
                            ))}
                        </select>
                    </div>

                    {selectedProduct && (
                        <div className="rounded-xl bg-teal-50 p-4">
                            <p className="text-xs text-teal-700">
                                Stok saat ini
                            </p>
                            <p className="text-xl font-bold text-teal-800">
                                {selectedProduct.stock} pcs
                            </p>
                        </div>
                    )}

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Jumlah Barang Masuk
                        </label>
                        <input
                            required
                            type="number"
                            min="1"
                            step="1"
                            value={form.quantity}
                            onChange={(e) =>
                                setForm({ ...form, quantity: e.target.value })
                            }
                            placeholder="Contoh: 10"
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-teal-600"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Harga Beli Satuan (opsional)
                        </label>
                        <input
                            type="number"
                            min="0"
                            value={form.purchasePrice}
                            onChange={(e) =>
                                setForm({ ...form, purchasePrice: e.target.value })
                            }
                            placeholder="Contoh: 45000"
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-teal-600"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Supplier (opsional)
                        </label>
                        <input
                            value={form.supplier}
                            onChange={(e) =>
                                setForm({ ...form, supplier: e.target.value })
                            }
                            placeholder="Nama toko atau supplier"
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-teal-600"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Catatan (opsional)
                        </label>
                        <textarea
                            rows={2}
                            value={form.note}
                            onChange={(e) =>
                                setForm({ ...form, note: e.target.value })
                            }
                            placeholder="Tambahkan keterangan..."
                            className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-teal-600"
                        />
                    </div>

                    <button
                        type="submit"
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3.5 text-sm font-semibold text-white hover:bg-teal-800"
                    >
                        <ArrowDownToLine size={18} />
                        Simpan Stok Masuk
                    </button>
                </form>
            </div>

            {/* History */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <div className="border-b border-gray-100 p-4">
                    <h2 className="font-bold text-gray-900">
                        Riwayat Stok Masuk
                    </h2>
                    <div className="relative mt-3">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari barang..."
                            className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-teal-600"
                        />
                    </div>
                </div>

                {filteredRecords.length === 0 ? (
                    <div className="p-8 text-center">
                        <PackagePlus
                            size={34}
                            className="mx-auto text-gray-300"
                        />
                        <p className="mt-3 text-sm text-gray-500">
                            Belum ada riwayat stok masuk.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {filteredRecords.map((record) => (
                            <div key={record.id} className="space-y-2 p-4">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <p className="font-semibold text-gray-900">
                                            {record.productName}
                                        </p>
                                        <p className="mt-1 text-xs text-gray-500">
                                            {record.supplier || 'Supplier tidak dicatat'}
                                        </p>
                                    </div>
                                    <span className="rounded-lg bg-green-50 px-3 py-1.5 text-sm font-bold text-green-700">
                                        +{record.quantity} pcs
                                    </span>
                                </div>

                                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                                    <CalendarDays size={14} />
                                    {new Date(record.date).toLocaleString('id-ID')}
                                </div>

                                {record.purchasePrice > 0 && (
                                    <p className="text-xs text-gray-500">
                                        Harga beli: {formatRupiah(record.purchasePrice)}
                                    </p>
                                )}

                                {record.note && (
                                    <p className="text-xs text-gray-500">
                                        Catatan: {record.note}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
