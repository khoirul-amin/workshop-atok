
import { useMemo, useState } from 'react'

interface Product {
    id: string
    name: string
    sellingPrice: number
    stock: number
    shelfLocation: string
    image?: string
}

interface ServiceItem {
    productId: string
    productName: string
    quantity: number
    price: number
    subtotal: number
}

interface ServiceTransaction {
    id: string
    date: string
    motorcycle: string
    motorcycleType: string
    owner: string
    description: string
    items: ServiceItem[]
    laborFee: number
    total: number
}

const PRODUCTS_KEY = 'workshop_products'
const SERVICES_KEY = 'workshop_services'

const formatRupiah = (value: number) =>
    new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
    }).format(value)

const getProducts = (): Product[] => {
    try {
        return JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]')
    } catch {
        return []
    }
}

export default function Service({ title }: { title: string }) {
    const [products, setProducts] = useState<Product[]>(getProducts)

    const [motorcycle, setMotorcycle] = useState('')
    const [motorcycleType, setMotorcycleType] = useState('')
    const [owner, setOwner] = useState('')
    const [description, setDescription] = useState('')
    const [laborFee, setLaborFee] = useState('')

    const [selectedProduct, setSelectedProduct] = useState('')
    const [quantity, setQuantity] = useState('1')
    const [items, setItems] = useState<ServiceItem[]>([])

    const [message, setMessage] = useState('')

    const selectedProductData = products.find(
        (product) => product.id === selectedProduct
    )

    const sparepartTotal = useMemo(
        () => items.reduce((total, item) => total + item.subtotal, 0),
        [items]
    )

    const total = sparepartTotal + (Number(laborFee) || 0)

    const addItem = () => {
        setMessage('')

        if (!selectedProductData) {
            setMessage('Pilih sparepart terlebih dahulu.')
            return
        }

        const qty = Number(quantity)

        if (!Number.isInteger(qty) || qty <= 0) {
            setMessage('Jumlah sparepart harus lebih dari 0.')
            return
        }

        const alreadyAdded = items.find(
            (item) => item.productId === selectedProduct
        )

        const currentQuantity = alreadyAdded
            ? alreadyAdded.quantity
            : 0

        if (currentQuantity + qty > selectedProductData.stock) {
            setMessage(
                `Stok ${selectedProductData.name} hanya ${selectedProductData.stock}.`
            )
            return
        }

        if (alreadyAdded) {
            setItems((current) =>
                current.map((item) =>
                    item.productId === selectedProduct
                        ? {
                            ...item,
                            quantity: item.quantity + qty,
                            subtotal: (item.quantity + qty) * item.price,
                        }
                        : item
                )
            )
        } else {
            setItems((current) => [
                ...current,
                {
                    productId: selectedProductData.id,
                    productName: selectedProductData.name,
                    quantity: qty,
                    price: selectedProductData.sellingPrice,
                    subtotal: qty * selectedProductData.sellingPrice,
                },
            ])
        }

        setSelectedProduct('')
        setQuantity('1')
    }

    const removeItem = (productId: string) => {
        setItems((current) =>
            current.filter((item) => item.productId !== productId)
        )
    }

    const saveTransaction = () => {
        setMessage('')

        if (!motorcycle.trim() || !motorcycleType.trim()) {
            setMessage('Nama motor dan jenis motor wajib diisi.')
            return
        }

        if (!description.trim()) {
            setMessage('Keterangan service wajib diisi.')
            return
        }

        if (laborFee.trim() === '') {
            setMessage('Masukkan biaya jasa service.')
            return
        }

        const fee = Number(laborFee)

        if (!Number.isFinite(fee) || fee < 0) {
            setMessage('Biaya jasa tidak valid.')
            return
        }

        // Baca ulang stok terbaru sebelum menyimpan transaksi.
        const latestProducts = getProducts()

        for (const item of items) {
            const product = latestProducts.find(
                (product) => product.id === item.productId
            )

            if (!product || product.stock < item.quantity) {
                setMessage(
                    `Stok ${item.productName} tidak mencukupi. Silakan periksa kembali.`
                )
                setProducts(latestProducts)
                return
            }
        }

        // Kurangi stok hanya untuk sparepart yang digunakan.
        const updatedProducts = latestProducts.map((product) => {
            const usedItem = items.find(
                (item) => item.productId === product.id
            )

            return usedItem
                ? { ...product, stock: product.stock - usedItem.quantity }
                : product
        })

        const transaction: ServiceTransaction = {
            id: `SRV-${Date.now()}`,
            date: new Date().toISOString(),
            motorcycle: motorcycle.trim(),
            motorcycleType: motorcycleType.trim(),
            owner: owner.trim(),
            description: description.trim(),
            items,
            laborFee: fee,
            total,
        }

        try {
            const savedTransactions = JSON.parse(
                localStorage.getItem(SERVICES_KEY) || '[]'
            )

            localStorage.setItem(
                PRODUCTS_KEY,
                JSON.stringify(updatedProducts)
            )

            localStorage.setItem(
                SERVICES_KEY,
                JSON.stringify([transaction, ...savedTransactions])
            )

            setProducts(updatedProducts)
            setMotorcycle('')
            setMotorcycleType('')
            setOwner('')
            setDescription('')
            setLaborFee('')
            setItems([])
            setSelectedProduct('')
            setQuantity('1')
            setMessage('Transaksi service berhasil disimpan.')
        } catch {
            setMessage('Gagal menyimpan transaksi. Coba lagi.')
        }
    }

    const inputClass =
        'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100'

    return (
        <div className="space-y-6 pb-24">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    {title}
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Catat pekerjaan service, sparepart, dan biaya jasa.
                </p>
            </div>

            {message && (
                <div className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    {message}
                </div>
            )}

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Informasi motor */}
                <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <h2 className="mb-4 font-semibold text-gray-900">
                        Informasi Motor
                    </h2>

                    <div className="space-y-4">
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Nama Motor
                            </label>
                            <input
                                className={inputClass}
                                placeholder="Contoh: Honda Beat"
                                value={motorcycle}
                                onChange={(e) => setMotorcycle(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Jenis / Tipe Motor
                            </label>
                            <input
                                className={inputClass}
                                placeholder="Contoh: Beat FI 2022"
                                value={motorcycleType}
                                onChange={(e) => setMotorcycleType(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Nama Pemilik (Opsional)
                            </label>
                            <input
                                className={inputClass}
                                placeholder="Nama pemilik motor"
                                value={owner}
                                onChange={(e) => setOwner(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                Keterangan Service
                            </label>
                            <textarea
                                className={inputClass}
                                rows={3}
                                placeholder="Contoh: Tambal ban belakang, ganti oli, servis CVT..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>
                    </div>
                </section>

                {/* Sparepart */}
                <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div className="mb-4">
                        <h2 className="font-semibold text-gray-900">
                            Sparepart Digunakan
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                            Opsional. Kosongkan jika service tidak menggunakan sparepart.
                        </p>
                    </div>

                    {products.length === 0 ? (
                        <p className="text-sm text-amber-600">
                            Belum ada produk. Kamu tetap bisa mencatat service tanpa sparepart.
                        </p>
                    ) : (
                        <div className="space-y-3">
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                                    Pilih Sparepart
                                </label>
                                <select
                                    className={inputClass}
                                    value={selectedProduct}
                                    onChange={(e) => setSelectedProduct(e.target.value)}
                                >
                                    <option value="">Pilih produk</option>
                                    {products.map((product) => (
                                        <option
                                            key={product.id}
                                            value={product.id}
                                            disabled={product.stock <= 0}
                                        >
                                            {product.name} — Stok: {product.stock}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {selectedProductData && (
                                <p className="text-sm text-gray-500">
                                    Harga: {formatRupiah(selectedProductData.sellingPrice)}
                                    {' · '}
                                    Stok: {selectedProductData.stock}
                                </p>
                            )}

                            <div className="flex gap-2">
                                <input
                                    type="number"
                                    min="1"
                                    className={inputClass}
                                    value={quantity}
                                    onChange={(e) => setQuantity(e.target.value)}
                                    placeholder="Jumlah"
                                />
                                <button
                                    type="button"
                                    onClick={addItem}
                                    className="shrink-0 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white hover:bg-emerald-700"
                                >
                                    Tambah
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="mt-5 space-y-3">
                        {items.length === 0 ? (
                            <p className="rounded-xl bg-gray-50 p-4 text-center text-sm text-gray-400">
                                Tidak ada sparepart yang digunakan.
                            </p>
                        ) : (
                            items.map((item) => (
                                <div
                                    key={item.productId}
                                    className="flex items-center justify-between gap-3 rounded-xl bg-gray-50 p-3"
                                >
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-medium text-gray-900">
                                            {item.productName}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {item.quantity} × {formatRupiah(item.price)}
                                        </p>
                                    </div>

                                    <div className="flex shrink-0 items-center gap-3">
                                        <p className="text-sm font-semibold text-gray-900">
                                            {formatRupiah(item.subtotal)}
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => removeItem(item.productId)}
                                            className="text-sm text-red-500 hover:text-red-700"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </section>
            </div>

            {/* Pembayaran */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <h2 className="mb-4 font-semibold text-gray-900">
                    Rincian Pembayaran
                </h2>

                <div className="mb-4">
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                        Biaya Jasa Service
                    </label>
                    <input
                        type="number"
                        min="0"
                        className={inputClass}
                        placeholder="Contoh: 15000"
                        value={laborFee}
                        onChange={(e) => setLaborFee(e.target.value)}
                    />
                </div>

                <div className="space-y-3 border-t border-gray-100 pt-4">
                    <div className="flex justify-between text-sm text-gray-600">
                        <span>Total Sparepart</span>
                        <span>{formatRupiah(sparepartTotal)}</span>
                    </div>

                    <div className="flex justify-between text-sm text-gray-600">
                        <span>Biaya Jasa</span>
                        <span>{formatRupiah(Number(laborFee) || 0)}</span>
                    </div>

                    <div className="flex justify-between border-t border-gray-100 pt-4">
                        <span className="font-semibold text-gray-900">
                            Total Pembayaran
                        </span>
                        <span className="text-xl font-bold text-emerald-600">
                            {formatRupiah(total)}
                        </span>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={saveTransaction}
                    className="mt-6 w-full rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                    Simpan Transaksi Service
                </button>
            </section>
        </div>
    )
}
