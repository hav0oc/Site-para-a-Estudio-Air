import React, {useEffect,useState} from 'react'
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom'

export default function Payment(){
  const {id} = useParams()
  const [booking,setBooking]=useState(null)
  const [qr,setQr]=useState(null)
  const navigate = useNavigate()

  useEffect(()=>{
    async function load(){
      const res = await axios.get(`http://localhost:4000/api/bookings/${id}`)
      setBooking(res.data)
      const pay = await axios.post(`http://localhost:4000/api/bookings/${id}/pay`)
      setQr(pay.data.qr)
    }
    load()
  },[id])

  if(!booking) return <div className="p-8">Carregando...</div>

  return (
    <div className="container mx-auto p-8">
      <h2 className="text-2xl font-bold text-primary">Pagamento — {booking.service}</h2>
      <p className="mb-4">Valor: R$ {booking.amount.toFixed(2)}</p>

      {qr ? (
        <div className="flex flex-col items-center">
          <img src={qr} alt="PIX QR" className="w-56 h-56 bg-white p-2 rounded" />
          <p className="mt-3">Ou copie a chave PIX: <strong>11947071767</strong></p>
          <button className="mt-3 btn-primary" onClick={()=>navigate('/sucesso')}>Já paguei — confirmar</button>
        </div>
      ) : (
        <div>Gerando QR...</div>
      )}
    </div>
  )
}
