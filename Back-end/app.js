const express = require('express')
const cors = require('cors')
const app = express()
const allowedOrigins = [
    'http://127.0.0.1:5500',
    'http://localhost:5500',
    'https://captura-leads-frontend.onrender.com'
]
require('dotenv').config()
app.use(express.json())

app.use(cors({
    origin: allowedOrigins
}))

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok'
    })
})

function validateLead(name, phone, message) {

    if (
        typeof name !== 'string' ||
        typeof phone !== 'string' ||
        typeof message !== 'string'
    ) {
        return {
            valido: false,
            mensagem: 'Nome, Whatsapp e mensagem devem ser textos!'
        }
    }

    if (
        !name.trim() ||
        !phone.trim() ||
        !message.trim()
    ) {
        return {
            valido: false,
            mensagem: 'Nome, Whatsapp e mensagem são obrigatórios!'
        }
    }

    if (
        name.length > 100 ||
        phone.length > 20 ||
        message.length > 500
    ) {
        return {
            valido: false,
            mensagem: 'Um ou mais campos ultrapassaram o limite de caracteres permitido.'
        }
    }

    const phoneClean = phone.replace(/\D/g, '')

    if (phoneClean.length < 10 || phoneClean.length > 11) {
        return {
            valido: false,
            mensagem: 'Whatsapp inválido'
        }
    }

    return {
        valido: true
    }
}

app.post('/leads', (req, res) => {

    try {

        const name = req.body.nome
        const phone = req.body.whatsapp
        const message = req.body.mensagem

        const resultado = validateLead(name, phone, message)

        if (!resultado.valido) {
            return res.status(400).json({
                message: resultado.mensagem
            })
        }

        console.log('Lead recebido no servidor:', {
            name,
            phone,
            message
        })

        res.status(201).json({
            message: 'Lead recebido com sucesso!'
        })

    } catch (error) {

        console.error('Erro ao processar lead:', error)

        return res.status(500).json({
            message: 'Erro interno do servidor.'
        })
    }
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`O servidor está rodando na porta ${PORT}`)
})