import { createContext, useContext, useState, useCallback, useMemo } from "react";

const TemaContext = createContext(null)

export function TemaProvider({ children }) {
    const [tema, setTema] = useState('claro')

    const alterar = useCallback(() => {
        setTema((t) => (t === 'claro' ? 'escuro' : 'claro'))
    }, [])

    const value = useMemo(() => ({ tema, alterar }), [tema, alterar])

    return (
        <TemaContext.Provider value={value}>
            {children}
        </TemaContext.Provider>
    )
}


export function useTema() {
    return useContext(TemaContext)
}