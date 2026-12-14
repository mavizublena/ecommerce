

import { useEffect, useState } from 'react'
import './Index.css'
import servicioProductos from '../../servicios/productos'

export function Index() {
  const prodClear = {
    nombre: '',
    precio: '',
    stock: '',
    marca: '',
    categoria: '',
    detalles: '',
    foto: '',
    envio: false,
  }

  const [productos, setProductos] = useState([])
  const [producto, setProducto] = useState(prodClear)
  const [editarID, setEditarID] = useState(null)
  const [errores, setErrores] = useState({})

  useEffect(() => {
    async function pedir() {
      try {
        const productos = await servicioProductos.getAll()
        setProductos(productos)
      } catch (err) {
        alert('Error al cargar productos')
      }
    }
    pedir()
  }, [])

  function validar() {
    const erroresTemp = {}

    if (!producto.nombre.trim()) erroresTemp.nombre = 'El nombre es obligatorio'
    if (!producto.precio || producto.precio <= 0)
      erroresTemp.precio = 'El precio debe ser mayor a 0'
    if (!producto.stock || producto.stock < 0)
      erroresTemp.stock = 'El stock debe ser un número positivo'
    if (!producto.marca.trim()) erroresTemp.marca = 'Debe ingresar la marca'
    if (!producto.categoria.trim()) erroresTemp.categoria = 'Debe ingresar una categoría'
    if (!producto.foto.trim()) erroresTemp.foto = 'Debe ingresar la URL de la foto'

    setErrores(erroresTemp)
    return Object.keys(erroresTemp).length === 0
  }

  async function agregar(e) {
    e.preventDefault()

    if (!validar()) return //  Si hay errores, no continúa

    try {
      if (editarID) {
        const productoActualizado = await servicioProductos.actualizar(editarID, producto)
        setProductos(prev =>
          prev.map(p => (p.id === editarID ? productoActualizado : p))
        )
        alert('Producto actualizado correctamente')
      } else {
        const productoGuardado = await servicioProductos.guardar(producto)
        setProductos(prev => [...prev, productoGuardado])
        alert('Producto agregado correctamente')
      }

      setProducto(prodClear)
      setEditarID(null)
      setErrores({})
    } catch (err) {
      alert('Error al guardar el producto')
      console.error(err)
    }
  }
   async function borrar(id) {
      console.log ('borrar',id)
      if(confirm(`¿Está seguro de borrar el producto de id ${id}?`)) {

        // borramos el producto en el recurso remoto
        const productoEliminado = await servicioProductos.eliminar(id)

        // borramos el producto en el recurso local
      // productosMem.eliminar(productoEliminado.id)
      const productosClon = [...productos]
        const index = productos.findIndex(p => p.id==productoEliminado.id)
        productosClon.splice(index, 1)
        setProductos(productosClon)               
    }
  }

    function cancelar(id) {
      console.log ('cancelar',id)

       setEditarID (null)
       setProducto(prodClear)
      
      
    }

    function editar(id) {
      console.log ('editar',id)
      confirm(`¿va a editar el producto con id ${id}?`)

     

      setEditarID (id)

      const producto = productos.find (p => p.id ==id)
      setProducto(producto)

    
    }

  return (
    <div className="alta">
      <h1>Alta de productos</h1>
      <form className="alta-form" onSubmit={agregar}>
        <div className="input-group">
          <label htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            type="text"
            value={producto.nombre}
            onChange={e => setProducto({ ...producto, nombre: e.target.value })}
          />
          {errores.nombre && <div className="error-detail">{errores.nombre}</div>}
        </div>

        <div className="input-group">
          <label htmlFor="precio">Precio</label>
          <input
            id="precio"
            type="number"
            value={producto.precio}
            onChange={e => setProducto({ ...producto, precio: +e.target.value })}
          />
          {errores.precio && <div className="error-detail">{errores.precio}</div>}
        </div>

        <div className="input-group">
          <label htmlFor="stock">Stock</label>
          <input
            id="stock"
            type="number"
            value={producto.stock}
            onChange={e => setProducto({ ...producto, stock: +e.target.value })}
          />
          {errores.stock && <div className="error-detail">{errores.stock}</div>}
        </div>

        <div className="input-group">
          <label htmlFor="marca">Marca</label>
          <input
            id="marca"
            type="text"
            value={producto.marca}
            onChange={e => setProducto({ ...producto, marca: e.target.value })}
          />
          {errores.marca && <div className="error-detail">{errores.marca}</div>}
        </div>

        <div className="input-group">
          <label htmlFor="categoria">Categoría</label>
          <input
            id="categoria"
            type="text"
            value={producto.categoria}
            onChange={e => setProducto({ ...producto, categoria: e.target.value })}
          />
          {errores.categoria && <div className="error-detail">{errores.categoria}</div>}
        </div>

        <div className="input-group">
          <label htmlFor="detalles">Detalles</label>
          <input
            id="detalles"
            type="text"
            value={producto.detalles}
            onChange={e => setProducto({ ...producto, detalles: e.target.value })}
          />
          {errores.detalles && <div className="error-detail">{errores.detalles}</div>}
        </div>

        <div className="input-group">
          <label htmlFor="foto">Foto (URL)</label>
          <input
            id="foto"
            type="text"
            value={producto.foto}
            onChange={e => setProducto({ ...producto, foto: e.target.value })}
          />
          {errores.foto && <div className="error-detail">{errores.foto}</div>}
        </div>

        <div className="input-group">
          <input
            id="envio"
            type="checkbox"
            checked={producto.envio}
            onChange={e => setProducto({ ...producto, envio: e.target.checked })}
          />
          <label htmlFor="envio">Envío disponible</label>
        </div>

        <button className={editarID ? 'btnActualizar' : 'btnAgregar'}>
          {editarID ? 'Actualizar' : 'Agregar'}
        </button>
      </form>

       <h2>Lista de productos disponibles</h2> 
      
        {productos.length
           ?<table>
                <thead>
                <tr>
                    <th>#</th>
                    <th>nombre</th>
                    <th>precio</th>
                    <th>stock</th>
                    <th>marca</th>
                    <th>categoría</th>
                    <th>detalles</th>
                    <th>foto</th>
                    <th>envío</th>
                    <th>acciones</th>
                </tr>
                </thead>

                <tbody>
                    {
                      productos.map((producto,i) =>
                      <tr key = {i}>
                            
                        <td className="centrar">{producto.id}</td>
                        <td>{producto.nombre}</td>
                        <td className="centrar">${producto.precio}</td>
                        <td className="centrar">{producto.stock}</td>
                        <td>{producto.marca}</td>
                        <td>{producto.categoria}</td>
                        <td>{producto.detalles}</td>
                        <td><img width="75" src={producto.foto} alt= {"foto de "  + producto.nombre + '' + producto.marca} /></td>
                        <td className="centrar">{producto.envio? 'Si':'No'}</td>
                        <td>
                            <button disabled = {editarID }  className="borrar-editar btnBorrar" onClick={() => borrar(producto.id)
                            } >Borrar</button>

                            { editarID && (editarID == producto.id)
                                ?<button className="borrar-editar btnCancelar" onClick ={
                                  () => cancelar(producto.id)
                                } >Cancelar</button>

                                :<button className="borrar-editar  btnEditar" onClick={
                                  ()=> editar (producto.id)
                                }>Editar</button>
                            }
                    </td>
                 </tr> 
                    )
                    }
                </tbody>
           </table>
           : <h2>No se encontraron productos para mostrar</h2>
        }
      {/* productos.length > o && <table> </table>
      productos.length ==0  && <h2> no se encontraron...</h2> */}
   

      
    </div>
  )
}
