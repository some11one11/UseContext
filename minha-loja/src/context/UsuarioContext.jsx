import { createContext, useContext, useState, useCallback, useMemo } from "react"

const UsuarioContext = createContext(null)

export function UsuarioProvider({ children }) {
    const [usuario, setUsuario] = useState('Ana')

    const login = useCallback((nome) => setUsuario({ nome: 'Ana' }), [])
    const logout = useCallback(() => setUsuario(null), [])

    const value = useMemo(
        () => ({ usuario, login, logout }),
        [usuario, login, logout]
    )

    return (
        <UsuarioContext.Provider value={value} >
            {children}
        </UsuarioContext.Provider>
    )
}

export function useUsuario() {
    return useContext(UsuarioContext)
}