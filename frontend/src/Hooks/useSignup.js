import { useState } from 'react'
import { toast } from 'react-hot-toast'
import { useAuthContext } from '../context/AuthContext';

const useSignup = () => {
  const [loading, setLoading] = useState(false);
  const { setAuthUser } = useAuthContext();

  const signup = async ({ fullname, username, password, confirmpassword, gender }) => {
    const success = handleInputErrors({ fullname, username, password, confirmpassword, gender });

    if (!success) return;

    setLoading(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ fullname, username, password, confirmpassword, gender })
      });


      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }

      //Saving into local storage; for remmebering the user
      localStorage.setItem('Chat-user', JSON.stringify(data));
      setAuthUser(data);

      if (!res.ok) {
        toast.error(data.message);
        return;
      }
      console.log(data);
      toast.success("Signedup successfully");

    } catch (error) {
      console.log(error);
      toast.error('An error occurred');

    } finally {
      setLoading(false);
    }

  };

  return { loading, signup };

};

export default useSignup

const handleInputErrors = ({ fullname, username, password, confirmpassword, gender }) => {
  if (!fullname || !username || !password || !confirmpassword || !gender) {
    console.log('fields', fullname, username, password, confirmpassword, gender);
    toast.error('All fields are required');
    return false;
  }
  if (password !== confirmpassword) {
    toast.error('Passwords do not match');
    return false;
  }

  if (password.length < 6) {
    toast.error('Password must be at least 6 characters');
    return false;
  }
  return true;
}