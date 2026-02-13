import React, { useState } from 'react';

const Login = () => {
  // 1. State untuk input dan feedback
  const [formData, setFormData] = useState({ name: '', password: '' });
  const [status, setStatus] = useState({ message: '', type: '' });


  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm border border-gray-100">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900">Login</h1>
          <p className="text-gray-500 mt-2">Masuk ke akun kamu</p>
        </div>

        <form className="space-y-5">
          {/* Alert Message */}
          {status.message && (
            <div className={`p-3 rounded-lg text-sm text-center font-medium ${
              status.type === 'success' ? 'bg-green-100 text-green-700' : 
              status.type === 'info' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
            }`}>
              {status.message}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Nama</label>
            <input 
              name="name"
              type="text" 
              required
              value={formData.name}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition duration-200"
              placeholder="Username"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
            <input 
              name="password"
              type="password" 
              required
              value={formData.password} 
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition duration-200"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition duration-300 transform active:scale-[0.98] shadow-lg shadow-indigo-200"
          >
            Masuk
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-600">
          Belum punya akun? <a href="/register" className="text-indigo-600 font-bold hover:underline">Daftar sekarang</a>
        </p>
      </div>
    </div>
  );
};

export default Login;