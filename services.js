const express = require('express')
const router = express.Router()

router.get('/', (req,res)=>{
  res.json([
    {name:'Lavagem Premium', price:59.90, id:'lavagem'},
    {name:'Impermeabilização', price:39.90, id:'impermeabilizacao'},
    {name:'Combo Premium', price:89.90, id:'combo'}
  ])
})

module.exports = router
