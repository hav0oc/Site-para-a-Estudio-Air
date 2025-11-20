const mongoose = require('mongoose')
const BookingSchema = new mongoose.Schema({
  name: String,
  phone: String,
  service: String,
  date: Date,
  quantity: Number,
  amount: Number,
  status: {type:String, default:'PENDENTE'},
  createdAt: {type:Date, default:Date.now}
})
module.exports = mongoose.model('Booking', BookingSchema)
