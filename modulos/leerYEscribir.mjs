import fsp from 'node:fs/promises'
import path from 'node:path'

const ruta = path.join('./usuarios.json')

export async function escribirArchivo(datos) {
  // Si no recibimos datos válidos, lanzamos un error antes de intentar escribir
  if (!datos || !Array.isArray(datos)) {
    throw new Error('Los datos a escribir no son válidos, se esperaba un array')
  }

  await fsp.writeFile(ruta, JSON.stringify(datos, null, 2))
}

export async function leerArchivo() {
  const contenido = await fsp.readFile(ruta, 'utf8')

  if (!contenido) {
    throw new Error('El archivo está vacío o no se pudo leer')
  }

  return contenido
}