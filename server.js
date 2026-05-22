const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: 'API Universal funcionando 🚀'
  })
})

app.get('/users', (req, res) => {
  res.json([
    {
      id: 1,
      nome: 'Giovani'
    },
    {
      id: 2,
      nome: 'Studio API'
    }
  ])
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
})