import { createContext, useContext, useState, useCallback, useMemo } from "react";

const IdiomaContext = createContext(null)
export function IdiomaProvider({ children }) {
    const [idioma, setIdioma] = useState('pt')

    const alterarIdioma = useCallback(() => {
        setIdioma((i) => i === 'pt' ? 'en' : 'pt')
    }, [])
    return (
        <IdiomaContext.Provider value={{ idioma, setIdioma, alterarIdioma }}>
            {children}
        </IdiomaContext.Provider>
    )
}
export function useIdioma() {
    return useContext(IdiomaContext)
}