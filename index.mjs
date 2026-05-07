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