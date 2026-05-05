import express from 'express'
import {obtenerProductos, obtenerProducto} from './funciones.mjs'

 //import productos from './productos.mjs'

const puerto = 3000

const app = express()

//GET api/v1/productos --> todos
app.get('/api/v1/productos',obtenerProductos)

//GET api/v1/productos/:id  --> busca por id
app.get('/api/v1/productos/:id',obtenerProducto)


//POST api/v1/productos --> Dar de alata a un nuevo producto



app.listen(puerto)