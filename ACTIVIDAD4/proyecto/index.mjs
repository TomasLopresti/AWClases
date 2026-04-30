import express from 'express'

const PUERTO = 3000

const app = express()

// Middleware: verifica si el código del parámetro coincide con el de la API
const verificarCodigo = async (req, res, next) => {
    const codigoParam = req.params.codigo

    const response = await fetch('http://localhost:4321/usuario')
    const usuario = await response.json()
    const codigoAPI = String(usuario.codigo)

    if (codigoParam === codigoAPI) {
        next()
    } else {
        res.status(400).json({ mensaje: 'El código es incorrecto' })
    }
}

// GET /:codigo con middleware de verificación
app.get('/:codigo', verificarCodigo, (req, res) => {
    res.status(200).json({ mensaje: 'El código es correcto' })
})

app.listen(PUERTO)