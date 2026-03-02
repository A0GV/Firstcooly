import './App.css'
import SideBar from './components/sidebar'
import Card from './components/Card'
import Bimba from './assets/Bimbaaa.jpeg'
import Lizzy from './assets/Lizzy.jpeg'
import Cato from './assets/Cato.jpeg'
import William from './assets/William.jpeg'
import Header from './components/Header'
import Boton from './components/Boton'
import Footer from './components/Footer'

function App() {

  return (
    <>
    <div className="flex flex-col h-screen">
      <Header/>

      <div className="flex flex-1">
        <div className='border-r border-gray-200'>
          <SideBar paginas='Mis perros lindos'/>
          <SideBar paginas='Favoritos'/>
          <SideBar paginas='Fotos con mis perros'/>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            <Card imagen={Bimba} nombre='BIMBA' personalidad='Es una floja que le encanta comer pero es mi pug fav' />
            <Card imagen={Lizzy} nombre='Lizzy' personalidad='Es la mama de william, aun ya siendo señora es muy activa y ella no pide cosas, ella las exije. Muy cariñosa y linda' />
            <Card imagen={Cato} nombre='Cato' personalidad='Mi primer perro, me acompaño por muchas etapas de mi vida. Era muy activo y nos tenia mucho cariño. DEP' />
            <Card imagen={William} nombre='William' personalidad='Lo criamos desde que nacio, siento que tiene apego ansioso y es muy celoso, si ve que a otro perro le haces cariño, va y lo empuja para que le des el cariño a el.' />
          </div>
          
          <div className="flex gap-3 p-6">
            <Boton tipo='prima' TextBoton='Agregar perro'/>
            <Boton tipo='secundario' TextBoton='Ver Favoritos'/>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
    </>
  )
}

export default App
