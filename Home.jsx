import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <section className="container mx-auto p-8">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-4xl font-bold text-primary mb-4">Estética e Higiene para seus tênis</h2>
          <p className="mb-4 text-gray-700">Transformamos seu tênis com limpeza profunda, desodorização e restauração de couro e tecido. Antes de pagar, entenda o processo e veja exemplos de antes e depois.</p>
          <div className="flex gap-3">
            <Link to="/agendar" className="btn-primary">Agendar</Link>
            <Link to="/servicos" className="px-4 py-2 border rounded">Ver serviços</Link>
          </div>
        </div>

        <div>
          <div className="bg-white p-4 rounded shadow">
            <div className="text-sm font-semibold text-primary">Antes</div>
            <div className="h-40 bg-gray-100 rounded my-2 flex items-center justify-center">Imagem 'Antes' (substitua)</div>
            <div className="text-sm font-semibold text-primary">Depois</div>
            <div className="h-40 bg-gray-100 rounded my-2 flex items-center justify-center">Imagem 'Depois' (substitua)</div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="p-3 bg-white rounded shadow">
              <strong>Higienização</strong>
              <p className="text-sm text-gray-600">Elimina odores e bactérias</p>
            </div>
            <div className="p-3 bg-white rounded shadow">
              <strong>Restauração</strong>
              <p className="text-sm text-gray-600">Restaura aspecto do material</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
