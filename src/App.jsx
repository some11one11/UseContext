import { Outlet } from 'react-router-dom'
import Cabecalho from './components/Cabecalho.jsx'
import './App.css'
import Rodape from './components/rodape.jsx'
import { useTema } from './context/TemaContext.jsx'
import { useCarrinho } from './context/CarrinhoContext.jsx'
//  os componentes que são "carteiros" são loja, pagina, vitrine. o provider só entra no main.jsx

// questão 4.1: Context é a melhor escolha?
// decida entre Context, lifting state ou estado local para cada um dos seguintes cenários. Justifique sua resposta.
// cenario 1: um modal aberto/fechado usado por só 2 componentes irmãos. resposta: não, usar estado local ou lifting state. Context é mais complexo e tem mais overhead, não vale a pena para só 2 componentes irmãos.
// cenario 2: o tema do app inteiro. resposta: sim, usar Context. O tema é algo que provavelmente vai ser usado por muitos componentes em diferentes níveis da árvore de componentes, então faz sentido usar Context para evitar passar props manualmente por muitos níveis.
// cenario 3: o texto de um campo de busca. resposta: não, usar estado local. O texto de um campo de busca geralmente é algo que só interessa para o próprio componente do campo de busca, então não faz sentido usar Context para isso. O estado local é mais simples e direto para esse caso.
function App() {
  
  const { tema } = useTema()
  const {adicionar} = useCarrinho()

  return (
    <div className={tema === 'escuro' ? 'tema-escuro' : 'tema-claro'}>
      <Cabecalho /> 
      <button onClick={adicionar}>Adicionar numero</button>
      <Outlet/>
      <Rodape/>
    </div>
  )
}

export default App
