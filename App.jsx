import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import Benefits from './pages/Benefits'
import Booking from './pages/Booking'
import Payment from './pages/Payment'
import Success from './pages/Success'
import Admin from './pages/Admin'
import Login from './pages/Login'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/servicos" element={<Services/>} />
          <Route path="/beneficios" element={<Benefits/>} />
          <Route path="/agendar" element={<Booking/>} />
          <Route path="/pagamento/:id" element={<Payment/>} />
          <Route path="/sucesso" element={<Success/>} />
          <Route path="/admin" element={<Admin/>} />
          <Route path="/login" element={<Login/>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
