import { createContext, useContext, useState, useCallback, useMemo } from "react";

const CarrinhoContext = createContext(null)

export function CarrinhoProvider({ children }) {
    const [numero, setNumero] = useState(0)
    const adicionar = useCallback(() => {
        setNumero((n) => n + 1)
    }, [])

    const remover = useCallback((numero) => {
        setNumero((n) => n - 1)
    }, [])
    return (
        <CarrinhoContext.Provider value={{ numero, adicionar, remover}}>
            {children}
        </CarrinhoContext.Provider>
    )
}
export function useCarrinho() {
    return useContext(CarrinhoContext)
}
