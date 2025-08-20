import { createContext, useEffect, useState, useContext } from "react";
import { io } from "socket.io-client";
import { useAuthContext } from "./AuthContext.jsx";

const SocketContext = createContext();

const useSocketContext = () => useContext(SocketContext);

const SocketContextProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const { authUser } = useAuthContext();
    console.log("⚡ SocketContextProvider rendered; authUser =", authUser);


    useEffect(() => {
        console.log("SocketContext useEffect triggered; authUser =", authUser);

        if (!authUser || !authUser._id) return;

        console.log("⚡ Connecting socket for", authUser._id);
        const s = io("http://localhost:8000", {
            query: { userId: authUser._id }
        });
        setSocket(s);

        s.on("getOnlineUsers", (users) => {
            setOnlineUsers(users);
            console.log("✅ Online users received:", users);
        });

        return () => s.close();
    }, [authUser]);



    return (
        <SocketContext.Provider value={{ socket, onlineUsers }}>
            {children}
        </SocketContext.Provider>
    );
};

export { SocketContextProvider, useSocketContext };
