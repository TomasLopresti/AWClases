
import http from 'node:http'
import path from 'node:path'
import fsp from 'node:fs/promises'

const ruta = path.join('./usuarios.json')

const app = http.createServer(async (peticion, respuesta) => {

  if (peticion.method === 'GET' && peticion.url === '/usuarios') {
    try {
      const apiRespuesta = await fetch('https://api.escuelajs.co/api/v1/users')
      const usuarios = await apiRespuesta.json()

      await fsp.writeFile(ruta, JSON.stringify(usuarios, null, 2))

      const contenido = await fsp.readFile(ruta, 'utf8')

      respuesta.statusCode = 200
      respuesta.setHeader('Content-Type', 'application/json')
      return respuesta.end(contenido)

    } catch (e) {
      console.log(e)
      respuesta.statusCode = 500
      return respuesta.end('Error interno del servidor')
    }
  }

  if (peticion.method === 'GET' && peticion.url === '/usuarios/filtrados') {
    try {
      const apiRespuesta = await fetch('https://api.escuelajs.co/api/v1/users')
      const usuarios = await apiRespuesta.json()

      await fsp.writeFile(ruta, JSON.stringify(usuarios, null, 2))

      const contenido = await fsp.readFile(ruta, 'utf8')
      const filtrados = JSON.parse(contenido).filter(usuario => usuario.id < 10)

      respuesta.statusCode = 200
      respuesta.setHeader('Content-Type', 'application/json')
      return respuesta.end(JSON.stringify(filtrados, null, 2))

    } catch (e) {
      console.log(e)
      respuesta.statusCode = 500
      return respuesta.end('Error interno del servidor')
    }
  }

  respuesta.statusCode = 404
  return respuesta.end('Recurso no encontrado')

})

app.listen(3000, () => {
  console.log('servidor escuchando en http://localhost:3000')
})
