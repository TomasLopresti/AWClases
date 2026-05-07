import productos from "./productos.mjs";

export function obtenerProductos(req, res){
     res.json(productos)
}

export function obtenerProducto(req, res){
     
    const  id = parseInt(req.params.id)
    const resultado = productos.filter(p => p.id === id)
    
   
    
    if (resultado.length === 0) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }
     res.json(resultado)
    
}

export function altaProducto(req, res){
    const producto = req.body
    const productoFinal = {
        id: productos.ultimo_id + 1,

        ...producto
    }

    productos.datos.push(productoFinal)
    productos.ultimo_id = productos.ultimo_id +1
    res.status(201).json({mensaje: "se dio de alta el producto"})

}

export function actualizarProducto(req, res){
    const id = parseInt(req.params.id)
    const index = productos.datos.findIndex(p => p.id === id)

    if (index === -1) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    productos.datos[index] = { id, ...req.body }
    res.json({ mensaje: 'Producto actualizado' })
}

export function modificarProdcuto(req, res){
    const id_producto = Number(req.params.id)

    const producto = req.body

    productos.datos.map((producto)=>{
        // const indice = productos.datos.indexOf(producto)
        // console.log(indice)
        if (producto.id === id_producto){
            const indice = productos.datos.indexOf(producto)

            productos.datos[indice] = {
                id: id_producto,
                
                ...producto
            }
        }

    })
    res.json({mensaje: 'Producto actualizado con id' + id_producto})

}