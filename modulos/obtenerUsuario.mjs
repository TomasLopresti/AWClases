export async function obtenerUsuarios() {
  const apiRespuesta = await fetch('https://api.escuelajs.co/api/v1/users')

  if (!apiRespuesta.ok) {
    throw new Error(`Error al contactar la API: ${apiRespuesta.status} ${apiRespuesta.statusText}`)
  }

  const usuarios = await apiRespuesta.json()
  return usuarios
}