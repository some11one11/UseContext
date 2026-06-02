
import { useTema } from "../context/TemaContext"
import { useCarrinho } from '../context/CarrinhoContext.jsx'
import { useIdioma } from '../context/IdiomaContext.jsx'
export default function Rodape() {
    const { tema, alterar } = useTema()
    const { alterarIdioma, idioma } = useIdioma()

    return (
        <footer>
            <p>Rodapé - Tema Atual: {tema}</p>
            <button onClick={alterar}>Trocar Tema</button>
            <button onClick={alterarIdioma} style={{ marginLeft: 8 }}>Trocar Idioma</button>
            <p> idioma atual: {idioma}</p>
        </footer>
    )
}