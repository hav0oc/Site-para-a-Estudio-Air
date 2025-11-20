const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

const ADMIN = { email:'admin@studioair', passwordHash: bcrypt.hashSync('mudar123',8) }

router.post('/login', (req,res)=>{
  const {email,password} = req.body
  if(email===ADMIN.email && bcrypt.compareSync(password, ADMIN.passwordHash)){
    const token = jwt.sign({email}, process.env.JWT_SECRET || 'dev', {expiresIn:'7d'})
    return res.json({token})
  }
  res.status(401).json({error:'Credenciais inválidas'})
})

module.exports = router
