<<<<<<< HEAD
import express from 'express'
import {obtenerProductos, obtenerProducto, altaProducto, actualizarProducto, modificarProdcuto} from './funciones.mjs'

 //import productos from './productos.mjs'

const puerto = 3000

const app = express()

app.use(express.json())

//GET api/v1/productos --> todos
app.get('/api/v1/productos',obtenerProductos)

//GET api/v1/productos/:id  --> busca por id
app.get('/api/v1/productos/:id',obtenerProducto)


//POST api/v1/productos --> Dar de alata a un nuevo producto
app.post('/api/v1/productos', altaProducto)

//PUT api/v1/productos/:id --> actualizar producto 
app.put('/api/v1/productos/:id', modificarProdcuto)


app.listen(puerto)
=======
import http from 'node:http'
import { obtenerUsuarios } from './modulos/obtenerUsuario.mjs'
import { escribirArchivo, leerArchivo } from './modulos/leerYEscribir.mjs'

const app = http.createServer(async (peticion, respuesta) => {

  if (peticion.method === 'GET' && peticion.url === '/usuarios') {
    try {
      const usuarios = await obtenerUsuarios()
      await escribirArchivo(usuarios)
      const contenido = await leerArchivo()

      respuesta.statusCode = 200
      respuesta.setHeader('Content-Type', 'application/json')
      return respuesta.end(contenido)

    } catch (e) {
      // El catch recibe cualquier error lanzado con throw new Error
      console.log(e.message)
      respuesta.statusCode = 500
      return respuesta.end(`Error: ${e.message}`)
    }
  }

  if (peticion.method === 'GET' && peticion.url === '/usuarios/filtrados') {
    try {
      const usuarios = await obtenerUsuarios()
      await escribirArchivo(usuarios)
      const contenido = await leerArchivo()
      const filtrados = JSON.parse(contenido).filter(usuario => usuario.id < 10)

      respuesta.statusCode = 200
      respuesta.setHeader('Content-Type', 'application/json')
      return respuesta.end(JSON.stringify(filtrados, null, 2))

    } catch (e) {
      // El catch recibe cualquier error lanzado con throw new Error
      console.log(e.message)
      respuesta.statusCode = 500
      return respuesta.end(`Error: ${e.message}`)
    }
  }

  respuesta.statusCode = 404
  return respuesta.end('Recurso no encontrado')

})

app.listen(3000, () => {
  console.log('servidor escuchando en http://localhost:3000')
})
>>>>>>> 4c76b4b7ea35b80117273ee5d7b5b5d52a471f67
