import express, { json } from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { dadosClientes } from './base.js'

dotenv.config()

const app = express()
const porta = process.env.PORTA

app.use(cors ())
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Deu certo!')
})

app.get('/mensagem', (req, res) =>{
    res.status(200).json({
        status : 'OK',
        message : 'Deu tudo certo!'
    })
})

app.get('/clientes', (req, res) => {
    const clientes = dadosClientes()
    res.status(200).json(clientes)
})
app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`)
})