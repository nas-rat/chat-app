import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuthContext } from '../context/AuthContext.jsx';


const useLogin = () => {


    const [loading, setloading] = useState(false);
    const { setAuthUser } = useAuthContext();

    const login = async (username, password) => {

        const success = handleInputErrors(username, password);
        if (!success) return;

        try {
            setloading(true);
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });

            const data = await res.json();

            if (data.error) {
                throw new Error(data.error);
            }
            console.log(data);

            localStorage.setItem('Chat-user', JSON.stringify(data));
            setAuthUser(data);

        } catch (error) {
            toast.error("Invalid Credentials");
        } finally {
            setloading(false);
        }
    }
    return { login, loading }
}

export default useLogin


const handleInputErrors = (username, password) => {
    if (!username || !password) {

        toast.error('All fields are required');
        return false;
    }

    return true;
}