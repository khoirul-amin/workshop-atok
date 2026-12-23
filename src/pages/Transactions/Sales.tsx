
import { useEffect, useMemo, useState } from 'react'
import {
    ShoppingCart,
    Plus,
    Minus,
    Trash2,
    Search,
    CheckCircle,
} from 'lucide-react'

interface Product {
    id: string
    name: string
    sellingPrice: number
    stock: number
    shelfLocation: string
    image?: string
}

interface CartItem {
    productId: string
    name: string
    price: number
    quantity: number
    stock: number
}

interface SaleRecord {
    id: string
    date: string
    buyerName: string
    items: {
        productId: string
        productName: string
        quantity: number
        price: number
        subtotal: number
    }[]
    total: number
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

const formatRupiah = (value: number) =>
    new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
    }).format(value)

const getProducts = (): Product[] => {
    try {
        const saved = localStorage.getItem('workshop_products')
        return saved ? JSON.parse(saved) : initialProducts
    } catch {
        return initialProducts
    }
}

export default function Sales({ title }: { title: string }) {
    const [products, setProducts] = useState<Product[]>(getProducts)
    const [cart, setCart] = useState<CartItem[]>([])
    const [buyerName, setBuyerName] = useState('')
    const [search, setSearch] = useState('')
    const [quantity, setQuantity] = useState(1)
    const [selectedProductId, setSelectedProductId] = useState('')
    const [isSuccess, setIsSuccess] = useState(false)

    useEffect(() => {
        localStorage.setItem('workshop_products', JSON.stringify(products))
    }, [products])

    const filteredProducts = useMemo(() => {
        return products.filter((product) =>
            product.name.toLowerCase().includes(search.toLowerCase())
        )
    }, [products, search])

    const selectedProduct = products.find(
        (product) => product.id === selectedProductId
    )

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    )

    const grandTotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    )

    const addToCart = () => {
        if (!selectedProduct || quantity < 1) return

        const existingItem = cart.find(
            (item) => item.productId === selectedProduct.id
        )

        const currentQuantity = existingItem?.quantity ?? 0

        if (currentQuantity + quantity > selectedProduct.stock) {
            alert('Jumlah melebihi stok yang tersedia.')
            return
        }

        if (existingItem) {
            setCart((prev) =>
                prev.map((item) =>
                    item.productId === selectedProduct.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                )
            )
        } else {
            setCart((prev) => [
                ...prev,
                {
                    productId: selectedProduct.id,
                    name: selectedProduct.name,
                    price: selectedProduct.sellingPrice,
                    quantity,
                    stock: selectedProduct.stock,
                },
            ])
        }

        setQuantity(1)
        setSelectedProductId('')
    }

    const updateQuantity = (productId: string, change: number) => {
        setCart((prev) =>
            prev
                .map((item) => {
                    if (item.productId !== productId) return item

                    const newQuantity = item.quantity + change

                    if (newQuantity > item.stock) {
                        alert('Jumlah melebihi stok yang tersedia.')
                        return item
                    }

                    return { ...item, quantity: newQuantity }
                })
                .filter((item) => item.quantity > 0)
        )
    }

    const removeFromCart = (productId: string) => {
        setCart((prev) =>
            prev.filter((item) => item.productId !== productId)
        )
    }

    const completeSale = () => {
        if (cart.length === 0) return

        const confirmed = window.confirm(
            `Selesaikan penjualan dengan total ${formatRupiah(grandTotal)}?`
        )

        if (!confirmed) return

        // Update product stock
        const updatedProducts = products.map((product) => {
            const cartItem = cart.find(
                (item) => item.productId === product.id
            )

            if (!cartItem) return product

            return {
                ...product,
                stock: product.stock - cartItem.quantity,
            }
        })

        // Save updated products
        localStorage.setItem(
            'workshop_products',
            JSON.stringify(updatedProducts)
        )

        setProducts(updatedProducts)

        // Create sale record
        const saleRecord: SaleRecord = {
            id: `SALE-${Date.now()}`,
            date: new Date().toISOString(),
            buyerName: buyerName.trim() || 'Pembeli Umum',
            items: cart.map((item) => ({
                productId: item.productId,
                productName: item.name,
                quantity: item.quantity,
                price: item.price,
                subtotal: item.price * item.quantity,
            })),
            total: grandTotal,
        }

        // Save sales history
        const savedSales = JSON.parse(
            localStorage.getItem('workshop_sales') || '[]'
        ) as SaleRecord[]

        localStorage.setItem(
            'workshop_sales',
            JSON.stringify([saleRecord, ...savedSales])
        )

        // Save stock-out records for future history integration
        const stockOutRecords = cart.map((item) => ({
            id: `OUT-${Date.now()}-${item.productId}`,
            date: new Date().toISOString(),
            productId: item.productId,
            productName: item.name,
            quantity: item.quantity,
            reason: 'Penjualan',
            referenceId: saleRecord.id,
        }))

        const savedStockOut = JSON.parse(
            localStorage.getItem('workshop_stock_out') || '[]'
        )

        localStorage.setItem(
            'workshop_stock_out',
            JSON.stringify([...stockOutRecords, ...savedStockOut])
        )

        setCart([])
        setBuyerName('')
        setIsSuccess(true)
    }

    return (
        <div className="space-y-6 pb-24">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    {title}
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Catat penjualan sparepart dan kelola stok secara otomatis.
                </p>
            </div>

            {isSuccess && (
                <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
                    <CheckCircle size={22} />
                    <div className="flex-1">
                        <p className="font-semibold">Penjualan berhasil!</p>
                        <p className="text-sm">
                            Transaksi sudah tersimpan dan stok telah diperbarui.
                        </p>
                    </div>
                    <button
                        onClick={() => setIsSuccess(false)}
                        className="text-sm font-medium"
                    >
                        Tutup
                    </button>
                </div>
            )}

            {/* Product selection */}
            <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
                <h2 className="mb-4 flex items-center gap-2 font-semibold text-gray-800">
                    <Plus size={19} />
                    Tambah Sparepart
                </h2>

                <div className="relative mb-3">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari nama sparepart..."
                        className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                    />
                </div>

                <div className="mb-4 max-h-52 space-y-2 overflow-y-auto">
                    {filteredProducts.map((product) => (
                        <button
                            key={product.id}
                            disabled={product.stock <= 0}
                            onClick={() => setSelectedProductId(product.id)}
                            className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${selectedProductId === product.id
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200'
                                } disabled:cursor-not-allowed disabled:opacity-40`}
                        >
                            <div>
                                <p className="font-medium text-gray-800">
                                    {product.name}
                                </p>
                                <p className="mt-1 text-xs text-gray-500">
                                    Rak {product.shelfLocation} · Stok {product.stock}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-semibold text-gray-800">
                                    {formatRupiah(product.sellingPrice)}
                                </p>
                                {selectedProductId === product.id && (
                                    <span className="text-xs text-blue-600">Dipilih</span>
                                )}
                            </div>
                        </button>
                    ))}

                    {filteredProducts.length === 0 && (
                        <p className="py-4 text-center text-sm text-gray-400">
                            Produk tidak ditemukan.
                        </p>
                    )}
                </div>

                {selectedProduct && (
                    <div className="space-y-3 border-t border-gray-100 pt-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-800">
                                    {selectedProduct.name}
                                </p>
                                <p className="text-xs text-gray-500">
                                    Stok tersedia: {selectedProduct.stock}
                                </p>
                            </div>
                            <p className="font-semibold text-gray-800">
                                {formatRupiah(selectedProduct.sellingPrice)}
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <label className="text-sm text-gray-600">Jumlah</label>
                            <input
                                type="number"
                                min="1"
                                max={selectedProduct.stock}
                                value={quantity}
                                onChange={(e) =>
                                    setQuantity(Math.max(1, Number(e.target.value)))
                                }
                                className="w-24 rounded-lg border border-gray-200 p-2 text-center outline-none focus:border-blue-500"
                            />
                            <button
                                onClick={addToCart}
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                            >
                                <Plus size={17} />
                                Tambah ke Keranjang
                            </button>
                        </div>
                    </div>
                )}
            </section>

            {/* Cart */}
            <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="flex items-center gap-2 font-semibold text-gray-800">
                        <ShoppingCart size={19} />
                        Keranjang Penjualan
                    </h2>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        {totalItems} item
                    </span>
                </div>

                {cart.length === 0 ? (
                    <div className="py-10 text-center text-gray-400">
                        <ShoppingCart size={35} className="mx-auto mb-3 opacity-40" />
                        <p className="text-sm">Belum ada barang di keranjang.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {cart.map((item) => (
                            <div
                                key={item.productId}
                                className="flex items-center justify-between gap-3 border-b border-gray-100 pb-4"
                            >
                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-medium text-gray-800">
                                        {item.name}
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        {formatRupiah(item.price)} / pcs
                                    </p>
                                    <p className="mt-1 text-sm font-semibold text-gray-800">
                                        {formatRupiah(item.price * item.quantity)}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => updateQuantity(item.productId, -1)}
                                        className="rounded-lg border border-gray-200 p-2 text-gray-600"
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span className="w-6 text-center text-sm font-semibold">
                                        {item.quantity}
                                    </span>
                                    <button
                                        onClick={() => updateQuantity(item.productId, 1)}
                                        className="rounded-lg border border-gray-200 p-2 text-gray-600"
                                    >
                                        <Plus size={14} />
                                    </button>
                                    <button
                                        onClick={() => removeFromCart(item.productId)}
                                        className="ml-1 rounded-lg p-2 text-red-500 hover:bg-red-50"
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Checkout */}
            <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
                <h2 className="mb-4 font-semibold text-gray-800">
                    Detail Pembayaran
                </h2>

                <label className="mb-2 block text-sm text-gray-600">
                    Nama Pembeli (Opsional)
                </label>
                <input
                    type="text"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Contoh: Budi"
                    className="mb-5 w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-blue-500"
                />

                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                    <div>
                        <p className="text-sm text-gray-500">Total Penjualan</p>
                        <p className="text-2xl font-bold text-gray-800">
                            {formatRupiah(grandTotal)}
                        </p>
                    </div>
                    <span className="text-sm text-gray-500">
                        {totalItems} barang
                    </span>
                </div>

                <button
                    onClick={completeSale}
                    disabled={cart.length === 0}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3.5 font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-300"
                >
                    <CheckCircle size={19} />
                    Selesaikan Penjualan
                </button>
            </section>
        </div>
    )
}
