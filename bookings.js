const express = require('express')
const router = express.Router()
const Booking = require('../models/Booking')
const QRCode = require('qrcode')

router.post('/', async (req,res)=>{
  const {name,phone,service,date,quantity} = req.body
  const prices = { 'Lavagem Premium':59.90, 'Impermeabilização':39.90, 'Combo Premium':89.90 }
  const amount = (prices[service] || 59.9) * (quantity || 1)
  const booking = await Booking.create({name,phone,service,date,quantity,amount})
  res.json(booking)
})

router.get('/:id', async (req,res)=>{
  const b = await Booking.findById(req.params.id)
  if(!b) return res.status(404).json({error:'Not found'})
  res.json(b)
})

router.post('/:id/pay', async (req,res)=>{
  const booking = await Booking.findById(req.params.id)
  if(!booking) return res.status(404).json({error:'Not found'})
  const pixText = `Chave PIX: 11947071767\nValor: R$ ${booking.amount.toFixed(2)}\nID: ${booking._id}`
  const qr = await QRCode.toDataURL(pixText)
  res.json({qr})
})

router.post('/:id/webhook-paid', async (req,res)=>{
  const booking = await Booking.findById(req.params.id)
  if(!booking) return res.status(404).send('not found')
  booking.status='PAGO'
  await booking.save()
  res.send('ok')
})

module.exports = router
