import { Outlet } from 'react-router-dom'
import Cabecalho from './components/Cabecalho.jsx'
import './App.css'
import Rodape from './components/rodape.jsx'
import { useTema } from './context/TemaContext.jsx'
//  os componentes que são "carteiros" são loja, pagina, vitrine. o provider só entra no main.jsx
function App() {
  const { tema } = useTema()

  return (
    <div className={tema === 'escuro' ? 'tema-escuro' : 'tema-claro'}>
      <Cabecalho /> 
      <Outlet/>
      <Rodape/>
    </div>
  )
}

export default App
