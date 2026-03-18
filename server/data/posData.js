const storeProfile = {
  name: 'Indomaret Demo Store',
  location: 'Jl. Sudirman No. 88, Jakarta',
  cashier: 'Admin POS',
  shift: 'Shift Pagi',
}

const products = [
  {
    id: 'SKU-1001',
    name: 'Indomilk Cokelat 190 ml',
    category: 'Minuman',
    price: 7500,
    stock: 36,
    popular: true,
  },
  {
    id: 'SKU-1002',
    name: 'Aqua Botol 600 ml',
    category: 'Minuman',
    price: 4500,
    stock: 58,
    popular: true,
  },
  {
    id: 'SKU-1003',
    name: 'Roma Kelapa 300 gr',
    category: 'Snack',
    price: 12800,
    stock: 14,
    popular: false,
  },
  {
    id: 'SKU-1004',
    name: 'Chitato Sapi Panggang',
    category: 'Snack',
    price: 11500,
    stock: 9,
    popular: true,
  },
  {
    id: 'SKU-1005',
    name: 'Beras Ramos 5 kg',
    category: 'Sembako',
    price: 78000,
    stock: 11,
    popular: false,
  },
  {
    id: 'SKU-1006',
    name: 'Gulaku Premium 1 kg',
    category: 'Sembako',
    price: 18500,
    stock: 24,
    popular: false,
  },
  {
    id: 'SKU-1007',
    name: 'Lifebuoy Total 10 100 ml',
    category: 'Personal Care',
    price: 13900,
    stock: 19,
    popular: false,
  },
  {
    id: 'SKU-1008',
    name: 'Pepsodent Herbal 190 gr',
    category: 'Personal Care',
    price: 16200,
    stock: 7,
    popular: true,
  },
]

const recentTransactions = [
  {
    id: 'TRX-20260318-001',
    customer: 'Pelanggan Umum',
    items: 3,
    total: 24800,
    paymentMethod: 'QRIS',
    time: '08:14 WIB',
  },
  {
    id: 'TRX-20260318-002',
    customer: 'Member',
    items: 5,
    total: 93400,
    paymentMethod: 'Debit',
    time: '09:02 WIB',
  },
  {
    id: 'TRX-20260318-003',
    customer: 'Pelanggan Umum',
    items: 4,
    total: 56800,
    paymentMethod: 'Tunai',
    time: '10:27 WIB',
  },
  {
    id: 'TRX-20260318-004',
    customer: 'Member',
    items: 6,
    total: 131500,
    paymentMethod: 'QRIS',
    time: '11:18 WIB',
  },
]

const getCategories = () => [...new Set(products.map((product) => product.category))]

export function createDashboardData() {
  const categories = getCategories()
  const revenueToday = recentTransactions.reduce(
    (totalValue, transaction) => totalValue + transaction.total,
    0,
  )
  const itemsSold = recentTransactions.reduce(
    (totalItems, transaction) => totalItems + transaction.items,
    0,
  )
  const lowStockCount = products.filter((product) => product.stock <= 12).length
  const averageBasket = Math.round(itemsSold / recentTransactions.length)

  return {
    store: {
      ...storeProfile,
      now: new Date().toISOString(),
    },
    summary: [
      {
        id: 'revenue',
        label: 'Omzet Hari Ini',
        value: revenueToday,
        format: 'currency',
        helper: `${recentTransactions.length} transaksi tersimpan`,
      },
      {
        id: 'items',
        label: 'Item Terjual',
        value: itemsSold,
        format: 'number',
        helper: `Rata-rata ${averageBasket} item per transaksi`,
      },
      {
        id: 'catalog',
        label: 'Produk Aktif',
        value: products.length,
        format: 'number',
        helper: `${categories.length} kategori siap jual`,
      },
      {
        id: 'restock',
        label: 'Perlu Restock',
        value: lowStockCount,
        format: 'number',
        helper: 'Pantau produk dengan stok <= 12',
      },
    ],
    categories,
    products,
    recentTransactions,
  }
}
