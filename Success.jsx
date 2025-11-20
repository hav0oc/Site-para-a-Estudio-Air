import React from 'react'

export default function Success(){
  return (
    <div className="container mx-auto p-8 text-center">
      <h2 className="text-2xl font-bold text-primary">Agendamento recebido!</h2>
      <p>Obrigado! Assim que confirmarmos o pagamento, entraremos em contato pelo WhatsApp.</p>
      <p className="mt-4">ID do pedido será enviado por mensagem.</p>
    </div>
  )
}
