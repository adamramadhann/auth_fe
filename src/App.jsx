import React, { useState } from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import Login from './page/Login';
import Register from './page/Register';

const App = () => {
  const [isLogin, setIsLogin] = useState(!!localStorage.getItem('user_token'));

  const handleLogout = () => {
    localStorage.removeItem('user_token');
    setIsLogin(false); 
  };

  return (
    <Routes>
      <Route 
        path='/' 
        element={
          isLogin ? (
            <div className="flex flex-col items-center justify-center min-h-screen bg-slate-100">
              <div className="bg-white p-10 rounded-2xl shadow-lg text-center">
                <h1 className='text-5xl font-black text-slate-800 mb-6'>Login Berhasil</h1>
                <p className="text-gray-500 mb-8">Selamat datang kembali di sistem.</p>
                <button 
                  onClick={handleLogout}
                  className="px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition shadow-lg shadow-red-200"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <Navigate to="/login" />
          )
        } 
      /> 

      <Route path='/login' element={<Login setIsLogin={setIsLogin} />} />
      <Route path='/register' element={<Register/>} />
      
      {/* Jika user ngetik asal, arahkan ke / atau /login */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

export default App