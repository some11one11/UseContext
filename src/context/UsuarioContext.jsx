import { createContext, useContext, useState, useCallback, useMemo, useEffect } from "react"

const UsuarioContext = createContext(null)

export function UsuarioProvider({ children }) {

    const [usuario, setUsuario] = useState(null)
    const [carregando, setCarregando] = useState(false)
    const login = useCallback((nome) => setUsuario({ nome: 'Ana' }), [])
    const logout = useCallback(() => setUsuario(null), [])
    useEffect(() => {
        if (!usuario) {
            setCarregando(true)
        } else {
            setCarregando(false)
        }
    }, [usuario])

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