
import { useTema } from "../context/TemaContext"

export default function Rodape() {
    const { tema, alterar } = useTema()
    return (
        <footer>
            <p>Rodapé - Tema Atual: {tema}</p>
            <button onClick={alterar}>Trocar Tema</button>
        </footer>
    )
}