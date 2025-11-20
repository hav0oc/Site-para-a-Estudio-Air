import React from 'react'

export default function Benefits(){
  return (
    <div className="container mx-auto p-8">
      <h2 className="text-2xl font-bold text-primary mb-4">Por que cuidar do seu tênis?</h2>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <strong>Durabilidade</strong>
          <p className="text-sm text-gray-600">Aumenta a vida útil dos materiais.</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <strong>Aparência</strong>
          <p className="text-sm text-gray-600">Deixa seu tênis com cara de novo.</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <strong>Higiene</strong>
          <p className="text-sm text-gray-600">Elimina fungos e maus odores.</p>
        </div>
      </div>
    </div>
  )
}
