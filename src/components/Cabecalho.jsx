import { useUsuario } from "../context/UsuarioContext.jsx"
import { useTema } from "../context/TemaContext.jsx"
import { useCarrinho } from '../context/CarrinhoContext.jsx'
export default function Cabecalho() {
    const { usuario, login, logout } = useUsuario()
    const { tema, alterar } = useTema()
    const { numero } = useCarrinho()
    if (!usuario) {
        return (
            <div>
                <button onClick={() => login('Ana')}>Entrar</button>
                <p>Carregando...</p>
                <span style={{ marginLeft: 8 }}>Carrinho: {numero}</span>
            </div>
        )
    }

    if (usuario) {
        return (
            <div>
                <span>Ola, {usuario.nome} <button onClick={logout}>Sair</button></span>
                <span style={{ marginLeft: 8 }}>Carrinho: {numero}</span>
            </div>
        )
    }
    
}