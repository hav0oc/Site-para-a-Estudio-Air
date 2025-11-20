import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Booking(){
  const [name,setName]=useState('')
  const [phone,setPhone]=useState('')
  const [service,setService]=useState('Lavagem Premium')
  const [date,setDate]=useState('')
  const [quantity,setQuantity]=useState(1)
  const navigate = useNavigate()

  const submit = async (e)=>{
    e.preventDefault()
    try{
      const res = await axios.post('http://localhost:4000/api/bookings',{name,phone,service,date,quantity})
      navigate(`/pagamento/${res.data._id}`)
    }catch(err){
      alert('Erro ao criar agendamento')
    }
  }

  return (
    <div className="container mx-auto p-8">
      <h2 className="text-2xl font-bold text-primary mb-4">Agendar Serviço</h2>
      <form onSubmit={submit} className="grid gap-4 max-w-md">
        <input required value={name} onChange={(e)=>setName(e.target.value)} placeholder="Seu nome" className="p-2 border rounded" />
        <input required value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Telefone (WhatsApp)" className="p-2 border rounded" />
        <select value={service} onChange={(e)=>setService(e.target.value)} className="p-2 border rounded">
          <option>Lavagem Premium</option>
          <option>Impermeabilização</option>
          <option>Combo Premium</option>
        </select>
        <input required type="datetime-local" value={date} onChange={(e)=>setDate(e.target.value)} className="p-2 border rounded" />
        <input type="number" min={1} value={quantity} onChange={(e)=>setQuantity(e.target.value)} className="p-2 border rounded" />
        <button className="btn-primary">Continuar para pagamento</button>
      </form>
    </div>
  )
}
