import axios from "axios"


//const url = 'https://68fbb68194ec96066026fb03.mockapi.io/api/productos/'

const url = 'http://localhost:8080/api/productos/' //AMBIENTE DE DESARROLLO
//const url = '/api/productos/'          //AMBIENTE DE PRODUCCION


export const proxyProducto = producto => {
    const handler = {
        get(target, prop) {
            //if(prop == 'id') prop = '_id'
            if(target['_id'] && prop == 'id') prop = '_id'
            return target[prop]
        }
    }

    return new Proxy(producto, handler)
}


const eliminarPropiedad = (obj, prop) => {
    const objClon = {...obj}        // clono el objeto fuente para evitar efecto secundarios en la eliminación de la propiedad
    delete objClon[prop]
    return objClon
}
const getAll = async () => (await axios.get(url)).data.map(producto => proxyProducto(producto))

const guardar = async prod => proxyProducto((await axios.post(url, prod)).data)

const actualizar = async (id,prod) => proxyProducto((await axios.put(url+id, eliminarPropiedad(prod, '_id'))).data)

const eliminar = async id => proxyProducto((await axios.delete(url+id)).data)



/* 
const getAll = () => axios.get(url).then(r => r.data)

const guardar = prod => axios.post(url, prod, {
        headers: { 'content-type':'application/json'}
}).then(r => r.data)

const actualizar = (id,prod) => axios.put (url+id, prod, {
    headers: { 'content-type':'application/json'}
}).then(r => r.data)

const eliminar = id => axios.delete (url+id).then(r => r.data)


 */

/* ---------------------------------- */
/*            exportación             */
/* ---------------------------------- */
export default {
    getAll,         // GET
    guardar,        // POST
    actualizar,     // PUT
    eliminar        // DELETE
}

