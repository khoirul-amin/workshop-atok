
export const dashboardStats = {
    totalProducts: 125,
    totalStock: 843,
    lowStock: 8,
    todayStockIn: 24,
    todayStockOut: 12,
    todayRevenue: 1250000,
}

export const bestSellingProducts = [
    { id: 1, name: 'Oli MPX 2', sold: 42, stock: 18 },
    { id: 2, name: 'Busi NGK', sold: 28, stock: 35 },
    { id: 3, name: 'Kampas Rem', sold: 19, stock: 8 },
    { id: 4, name: 'Oli Gardan', sold: 15, stock: 22 },
]

export const recentActivities = [
    {
        id: 1,
        name: 'Oli MPX 2',
        type: 'OUT',
        quantity: 2,
        description: 'Penjualan sparepart',
        time: '10:30',
    },
    {
        id: 2,
        name: 'Busi NGK',
        type: 'IN',
        quantity: 10,
        description: 'Stok masuk',
        time: '09:45',
    },
    {
        id: 3,
        name: 'Kampas Rem',
        type: 'OUT',
        quantity: 1,
        description: 'Servis motor',
        time: '09:15',
    },
]
