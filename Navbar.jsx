import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <header className="bg-primary text-white p-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="logo-placeholder">LOGO</div>
          <div>
            <h1 className="text-xl font-bold">Estúdio Air</h1>
            <div className="text-sm">Lavanderia e Higienização de Tênis</div>
          </div>
        </div>
        <nav className="space-x-4">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/servicos" className="hover:underline">Serviços</Link>
          <Link to="/beneficios" className="hover:underline">Por que cuidar</Link>
          <Link to="/agendar" className="hover:underline">Agendar</Link>
          <a href="https://wa.me/5511947071767" className="ml-4 btn-primary">WhatsApp</a>
        </nav>
      </div>
    </header>
  )
}
