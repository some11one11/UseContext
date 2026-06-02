import { useUsuario } from "../context/UsuarioContext.jsx"
import { useIdioma } from '../context/IdiomaContext.jsx'
export default function Home(){
    const { usuario } = useUsuario()
    const { idioma } = useIdioma()
    if (usuario) {
        return (
            <>
            {idioma == 'pt' ? (<h1>Seja bem-vindo, {usuario.nome}!</h1>) : (<h1>Welcome, {usuario.nome}!</h1>)}
            </>
        )
    }

} 