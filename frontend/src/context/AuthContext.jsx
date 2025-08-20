import { createContext, useContext, useState } from 'react';


export const AuthContext = createContext();

export const useAuthContext = () => {
    return useContext(AuthContext);
}

export const AuthContextProvider = ({ children }) => {
    const [Authuser, setAuthUser] = useState(JSON.parse(localStorage.getItem('Chat-user')) || null);

    return (
        <AuthContext.Provider value={{ Authuser, setAuthUser }}>
            {children}
        </AuthContext.Provider>
    )
}