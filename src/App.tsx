import { useEffect, useMemo, useState } from 'react'
import './App.css'

type SummaryCard = {
  id: string
  label: string
  value: number
  format: 'currency' | 'number'
  helper: string
}

type Product = {
  id: string
  name: string
  category: string
  price: number
  stock: number
  popular: boolean
}

type Transaction = {
  id: string
  customer: string
  items: number
  total: number
  paymentMethod: string
  time: string
}

type DashboardData = {
  store: {
    name: string
    location: string
    cashier: string
    shift: string
    now: string
  }
  summary: SummaryCard[]
  categories: string[]
  products: Product[]
  recentTransactions: Transaction[]
}

const currencyFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

const numberFormatter = new Intl.NumberFormat('id-ID')

const stackInfo = [
  { label: 'Frontend', value: 'React + TypeScript + Vite' },
  { label: 'Logic / API', value: 'Node.js + Express' },
  { label: 'Development', value: 'npm run dev' },
  { label: 'Production', value: 'npm run build + npm start' },
]

const formatSummaryValue = (value: number, format: SummaryCard['format']) =>
  format === 'currency' ? currencyFormatter.format(value) : numberFormatter.format(value)

function App() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null)
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [status, setStatus] = useState<'loading' | 'online' | 'error'>('loading')
  const [error, setError] = useState('')
  const [reloadToken, setReloadToken] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    const loadDashboard = async () => {
      setStatus('loading')

      try {
        const response = await fetch('/api/dashboard', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Backend Node.js belum merespons dengan benar.')
        }

        const data = (await response.json()) as DashboardData

        setDashboard(data)
        setStatus('online')
        setError('')
      } catch (requestError) {
        if (controller.signal.aborted) {
          return
        }

        setDashboard(null)
        setStatus('error')
        setError(
          requestError instanceof Error
            ? requestError.message
            : 'Gagal memuat data POS dari backend.',
        )
      }
    }

    void loadDashboard()

    return () => controller.abort()
  }, [reloadToken])

  const categoryOptions = useMemo(
    () => (dashboard ? ['Semua', ...dashboard.categories] : ['Semua']),
    [dashboard],
  )

  const filteredProducts = useMemo(() => {
    if (!dashboard) {
      return []
    }

    const normalizedQuery = query.trim().toLowerCase()

    return dashboard.products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Semua' || product.category === selectedCategory
      const matchesQuery =
        normalizedQuery.length === 0 ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.id.toLowerCase().includes(normalizedQuery)

      return matchesCategory && matchesQuery
    })
  }, [dashboard, query, selectedCategory])

  const popularProducts = useMemo(
    () => filteredProducts.filter((product) => product.popular).slice(0, 3),
    [filteredProducts],
  )

  if (!dashboard) {
    return (
      <main className="app-shell">
        <section className={`status-panel ${status === 'error' ? 'status-panel-error' : ''}`}>
          <span className={`status-pill ${status === 'error' ? 'status-error' : 'status-info'}`}>
            {status === 'loading' ? 'Menghubungkan frontend ke API Node.js' : 'Koneksi API gagal'}
          </span>
          <h1>Starter website POS sedang disiapkan</h1>
          <p>
            {status === 'loading'
              ? 'React + TypeScript sedang menunggu data dashboard dari backend.'
              : error}
          </p>
          {status === 'error' ? (
            <button
              type="button"
              className="primary-button"
              onClick={() => setReloadToken((currentValue) => currentValue + 1)}
            >
              Coba lagi
            </button>
          ) : null}
        </section>
      </main>
    )
  }

  const lastUpdated = new Date(dashboard.store.now).toLocaleString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">Starter kit website POS</span>
          <h1>Kasir web modern dalam satu directory.</h1>
          <p className="hero-description">
            UI dibangun dengan React + TypeScript, sementara logic dan data berjalan
            dari backend Node.js. Fondasi ini siap Anda lanjutkan ke produk, transaksi,
            pembayaran, dan laporan.
          </p>
          <div className="hero-pills">
            <span className="status-pill status-online">API Node.js online</span>
            <span className="status-pill status-info">{dashboard.store.shift}</span>
            <span className="status-pill status-info">{dashboard.store.cashier}</span>
          </div>
        </div>

        <div className="store-card">
          <p className="card-label">Store aktif</p>
          <h2>{dashboard.store.name}</h2>
          <p className="store-location">{dashboard.store.location}</p>
          <dl className="store-meta">
            <div>
              <dt>Sinkron terakhir</dt>
              <dd>{lastUpdated}</dd>
            </div>
            <div>
              <dt>Katalog tersedia</dt>
              <dd>{numberFormatter.format(dashboard.products.length)} produk</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="summary-grid">
        {dashboard.summary.map((item) => (
          <article key={item.id} className="summary-card">
            <p className="card-label">{item.label}</p>
            <strong>{formatSummaryValue(item.value, item.format)}</strong>
            <span>{item.helper}</span>
          </article>
        ))}
      </section>

      <section className="workspace">
        <div className="catalog-panel">
          <div className="panel-heading">
            <div>
              <p className="card-label">Katalog POS</p>
              <h2>Produk siap dijual</h2>
            </div>

            <label className="search-box">
              <span>Cari produk</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Nama produk atau SKU"
              />
            </label>
          </div>

          <div className="category-list" role="tablist" aria-label="Filter kategori">
            {categoryOptions.map((category) => (
              <button
                key={category}
                type="button"
                className={`category-chip ${
                  selectedCategory === category ? 'category-chip-active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article key={product.id} className="product-card">
                <div className="product-header">
                  <div>
                    <p className="product-category">{product.category}</p>
                    <h3>{product.name}</h3>
                  </div>
                  {product.popular ? <span className="popular-badge">Terlaris</span> : null}
                </div>
                <p className="product-sku">{product.id}</p>
                <div className="product-footer">
                  <strong>{currencyFormatter.format(product.price)}</strong>
                  <span
                    className={`stock-badge ${
                      product.stock <= 12 ? 'stock-badge-low' : 'stock-badge-ok'
                    }`}
                  >
                    Stok {product.stock}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <h3>Produk tidak ditemukan</h3>
              <p>Coba ubah kata kunci pencarian atau pilih kategori lain.</p>
            </div>
          ) : null}
        </div>

        <aside className="sidebar">
          <section className="side-card">
            <div className="side-card-heading">
              <div>
                <p className="card-label">Transaksi terbaru</p>
                <h2>Aktivitas kasir</h2>
              </div>
              <span className="transaction-count">
                {numberFormatter.format(dashboard.recentTransactions.length)} transaksi
              </span>
            </div>

            <div className="transaction-list">
              {dashboard.recentTransactions.map((transaction) => (
                <article key={transaction.id} className="transaction-item">
                  <div>
                    <h3>{transaction.customer}</h3>
                    <p>
                      {transaction.id} · {transaction.time}
                    </p>
                  </div>
                  <div className="transaction-meta">
                    <strong>{currencyFormatter.format(transaction.total)}</strong>
                    <span>
                      {transaction.items} item · {transaction.paymentMethod}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="side-card">
            <p className="card-label">Stack terpasang</p>
            <h2>Fondasi project</h2>
            <div className="stack-list">
              {stackInfo.map((item) => (
                <div key={item.label} className="stack-row">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="side-card">
            <p className="card-label">Highlight katalog</p>
            <h2>Produk unggulan</h2>
            <div className="highlight-list">
              {popularProducts.map((product) => (
                <div key={product.id} className="highlight-item">
                  <div>
                    <strong>{product.name}</strong>
                    <p>{product.category}</p>
                  </div>
                  <span>{currencyFormatter.format(product.price)}</span>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </section>
    </main>
  )
}

export default App
