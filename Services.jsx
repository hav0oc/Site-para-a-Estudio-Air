import React from 'react'

export default function Services(){
  return (
    <div className="container mx-auto p-8">
      <h2 className="text-2xl font-bold text-primary mb-4">Serviços</h2>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow border-2 border-primary">
          <h3 className="text-primary font-semibold">Lavagem Premium</h3>
          <p>Limpeza profunda, secagem e desodorização. — R$59,90</p>
        </div>
        <div className="p-4 bg-white rounded shadow border-2 border-primary">
          <h3 className="text-primary font-semibold">Impermeabilização</h3>
          <p>Proteção com produto profissional. — R$39,90</p>
        </div>
        <div className="p-4 bg-white rounded shadow border-2 border-primary">
          <h3 className="text-primary font-semibold">Combo Premium</h3>
          <p>Lavagem + Impermeabilização. — R$89,90</p>
        </div>
      </div>
    </div>
  )
}
