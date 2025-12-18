import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { InputField } from '../components/InputField';

const LoginPage = () => {
  const [loginValue, setLoginValue] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // 1. CHANGED: Use import.meta.env and VITE_ prefix for Vite
      const apiUrl = import.meta.env.VITE_API_URL;
      
      const res = await axios.post(`${apiUrl}/login`, { 
        loginValue, 
        password 
      });

      if (res.data.success) {
        localStorage.setItem('user', JSON.stringify(res.data.user));
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const isInvalid = loginValue === '' || password.length < 6;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-4">
      
      <div className="bg-[#121212] w-full max-w-[350px] pt-10 pb-6 px-10 flex flex-col items-center rounded-xl shadow-2xl border border-white/10">
        <h1 className="text-white font-serif text-5xl mb-10 tracking-tight italic">
            Instagram
        </h1>
        
        <form onSubmit={handleLogin} className="w-full flex flex-col gap-3">
          <InputField 
            placeholder="Phone number, username or email"
            type="text"
            value={loginValue}
            onChange={(e) => setLoginValue(e.target.value)}
          />
          
          <InputField 
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <a href="#" className="text-[#0095f6] text-[12px] text-right mt-1 mb-2">Forgotten password?</a>
          
          <button 
            disabled={isInvalid || loading}
            className="bg-[#0095f6] hover:bg-[#1877f2] text-white py-1.5 rounded-lg font-semibold text-sm transition-colors disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>

          <div className="flex items-center my-4">
            <div className="flex-grow h-[1px] bg-[#363636]"></div>
            <span className="px-4 text-[#8e8e8e] text-xs font-bold">OR</span>
            <div className="flex-grow h-[1px] bg-[#363636]"></div>
          </div>

          <button type="button" className="flex items-center justify-center gap-2 text-[#0095f6] font-bold text-sm">
            <img src="https://img.icons8.com/color/48/facebook-new.png" alt="fb" className="w-5 h-5" />
            Log in with Facebook
          </button>
        </form>

        {error && <p className="text-red-500 text-xs text-center mt-4">{error}</p>}
      </div>

      <div className="bg-[#121212] w-full max-w-[350px] mt-3 py-5 text-center rounded-xl border border-white/10">
        <p className="text-sm text-white">
          Don't have an account? <span className="text-[#0095f6] font-semibold cursor-pointer">Sign Up</span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;