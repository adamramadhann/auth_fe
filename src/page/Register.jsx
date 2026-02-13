import React, { useState } from 'react';

const Register = () => {
  // 1. Tambahkan state untuk menampung input user
  const [formData, setFormData] = useState({
    name: '',
    password: ''
  });
  const [status, setStatus] = useState(''); 

 
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm border border-gray-100">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900">Register</h1>
          <p className="text-gray-500 mt-2">Buat akun barumu.</p>
        </div>

        {/* 4. Hubungkan form ke fungsi handleRegister */}
        <form className="space-y-5">
          {status && (
            <div className={`p-3 rounded-lg text-sm text-center ${status.includes('Berhasil') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {status}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Nama</label>
            <input 
              name="name" 
              type="text" 
              required 
              // 5. Tambahkan value dan onChange
              value={formData.name} 
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition"
              placeholder="Username anda"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
            <input 
              name="password" 
              type="password" 
              required 
              // 6. Tambahkan value dan onChange
              value={formData.password} 
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition duration-300 shadow-lg shadow-emerald-200"
          >
            Daftar Sekarang
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-600">
          Sudah punya akun? <a href="/login" className="text-emerald-600 font-bold">Login</a>
        </p>
      </div>
    </div>
  );
};

export default Register;