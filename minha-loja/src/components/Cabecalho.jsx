import { useUsuario } from "../context/UsuarioContext.jsx"
import { useTema } from "../context/TemaContext.jsx"

export default function Cabecalho() {
    const { usuario, login, logout } = useUsuario()
    const { tema, alterar } = useTema()

    if (!usuario) {
        return (
            <div>
                <button onClick={() => login('Ana')}>Entrar</button>
                <button onClick={alterar} style={{ marginLeft: 8 }}>Trocar tema</button>
            </div>
        )
    }

    return (
        <div>
            <span>Ola, {usuario.nome} <button onClick={logout}>Sair</button></span>
            <button onClick={alterar} style={{ marginLeft: 8 }}>Trocar tema ({tema})</button>
        </div>
    )
}