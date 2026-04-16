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
