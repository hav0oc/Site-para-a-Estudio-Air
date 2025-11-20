require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const bookingRoutes = require('./routes/bookings')
const serviceRoutes = require('./routes/services')
const authRoutes = require('./routes/auth')

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/bookings', bookingRoutes)
app.use('/api/services', serviceRoutes)
app.use('/api/auth', authRoutes)

const PORT = process.env.PORT || 4000
mongoose.connect(process.env.MONGO_URI).then(()=>{
  console.log('MongoDB conectado')
  app.listen(PORT, ()=> console.log('Server rodando na porta', PORT))
}).catch(err=>console.error(err))
