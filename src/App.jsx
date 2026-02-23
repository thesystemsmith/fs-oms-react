import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProductPage from './pages/ProductPage'
import OrdersPage from './pages/OrdersPage'
import InventoryPage from './pages/InventoryPage'

function App() {
  return (
    //navigation between different components without full page refresh - single page application
    <BrowserRouter> 
    <Navbar />
    <Routes>
      <Route path="/" element={<Navigate to="/products" />} />
      <Route path='/products' element={<ProductPage />} />
      <Route path='/orders' element={<OrdersPage />} />
      <Route path='/inventory' element={<InventoryPage />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
