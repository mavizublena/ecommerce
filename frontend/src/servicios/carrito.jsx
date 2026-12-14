import axios from "axios"


//const url = 'https://68fbb68194ec96066026fb03.mockapi.io/api/productos/'


const url = 'https://localhost:8080/api/pedidos/' //AMBIENTE DE DESARROLLO
//const url = '/api/pedidos/'  //AMBIENTE DE PRODUCCION

//const enviar = async pedido => (await axios.post(url, pedido)).data

const enviar = pedido => axios.post(url, pedido, {
    headers: { 'content-type':'application/json'}
}).then(r => r.data)  


 

/* ---------------------------------- */
/*            exportación             */
/* ---------------------------------- */
export default {
    enviar,        // POST
}

