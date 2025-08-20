import './App.css'
import Home from './pages/home/home'
import Login from './pages/login/login'
import Signup from './pages/signup/signUp'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useAuthContext } from './context/AuthContext'


function App() {
  const { Authuser } = useAuthContext();
  return (
    <div className="p-4 h-screen flex justify-center items-center">
      <Routes>
        <Route path="/" element={Authuser ? <Home /> : <Navigate to={"/login"} />} />
        <Route path="/login" element={Authuser ? <Navigate to='/' /> : <Login />} />
        <Route path="/signup" element={Authuser ? <Navigate to='/' /> : <Signup />} />
      </Routes>
      <Toaster />
    </div>
  )
}

export default App
