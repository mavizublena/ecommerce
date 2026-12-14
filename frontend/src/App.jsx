

import './App.css'
import Navbar from './componentes/Navbar'

import {Index as Inicio} from  './componentes/INICIO/Index'
import {Index as Alta} from './componentes/ALTA/Index'
import {Index as Contacto} from './componentes/CONTACTO/Index'
import {Index as Nosotros} from './componentes/NOSOTROS/Index'
import {Index as Otra} from './componentes/OTRA/Index'
import {Index as Carrito} from './componentes/CARRITO/Index'
import Footer from './componentes/Footer'
import { BrowserRouter, Routes, Route, HashRouter} from 'react-router-dom' //agregado dom


import BotonCarr from  './componentes/BotonCarr'




function App() {
  
  

  return (
    <>
    {/* <BrowserRouter> */}
    <HashRouter>
    <header>
       <Navbar/>
        <div>
            <div id="logo">
                <img src="https://us.123rf.com/450wm/yustus/yustus1709/yustus170900019/85353736-big-sale-concept-detailed-illustration-of-the-seller-on-the-background-of-shelves-with-appliances.jpg" alt="imgen del logo" width="100px" height="65px"/> 
            </div>
            <div id="barra-busqueda">
                <form action="">
                    <label htmlFor="buscar">Buscar</label>
                    <input type="text" />
                    <input id="buscar" type="submit" value= "BUSCAR"  />
                    
                </form> 
            </div>
            <BotonCarr/>
        </div>
    </header>
    
    <main>
      <Routes>
          {/* componente de ruta raiz*/}
        <Route index element = { <Inicio/>} /> 

        {/* componentes de rutas de navegacion*/}
        <Route path ="inicio" element = {<Inicio/>}/>
        <Route path ="alta" element = {<Alta/>}/>
        <Route path ="contacto" element = {<Contacto/>}/>
        <Route path ="nosotros" element = {<Nosotros/>}/>
        <Route path ="otra" element = {<Otra/>}/>
        <Route path ="carrito" element = {<Carrito/>}/>

        <Route path ="carrito" element = {<BotonCarr/>}/>
       
        {/* componentes para default de rutas */}
        <Route path ='* ' element = {<Inicio/>} />


      </Routes>  
    </main>
    </HashRouter>
    {/* </BrowserRouter> */}
     <Footer/>
   
     
    </>
  )
}

export default App
