import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { UsuarioProvider } from './context/UsuarioContext.jsx'
import { TemaProvider } from './context/TemaContext.jsx'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import Carrinho from './pages/Carrinho.jsx'
import { CarrinhoProvider } from './context/CarrinhoContext.jsx'
import { IdiomaProvider } from './context/IdiomaContext.jsx'
const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/carrinho', element: <Carrinho /> }
    ]
  }
])

createRoot(document.getElementById('root')).render(

  <TemaProvider>
    <IdiomaProvider>
    <CarrinhoProvider>
    <UsuarioProvider>
      <RouterProvider router={router} />
    </UsuarioProvider>
    </CarrinhoProvider>
    </IdiomaProvider>
  </TemaProvider>
)
