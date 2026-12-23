
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import MainLayout from './layouts/MainLayout'

import Login from './pages/Auth/Login'
import Dashboard from './pages/Dashboard/Dashboard'
import StockIn from './pages/Inventory/StockIn'

import Products from './pages/Inventory/Products'

function Placeholder({ title }: { title: string }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <h1 className="text-xl font-bold">{title}</h1>
      <p className="text-sm text-gray-500 mt-2">
        Halaman ini sedang dalam tahap pengembangan.
      </p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Dashboard />} />

              <Route
                path="/transactions/service"
                element={<Placeholder title="Transaksi Servis" />}
              />

              <Route
                path="/transactions/sales"
                element={<Placeholder title="Penjualan Sparepart" />}
              />

              <Route
                path="/inventory/products"
                element={<Products />}
              />

              <Route
                path="/inventory/stock-check"
                element={<Placeholder title="Cek Stok" />}
              />

              <Route path="/inventory/stock-in" element={<StockIn title="Stock Masuk" />} />

              <Route
                path="/history"
                element={<Placeholder title="History Stok" />}
              />

              <Route
                path="/reports"
                element={<Placeholder title="Laporan" />}
              />
            </Route>
          </Route>

          <Route path="*" element={<Placeholder title="404 - Halaman tidak ditemukan" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
