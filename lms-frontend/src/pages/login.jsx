import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { GraduationCap, LogIn } from 'lucide-react';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://127.0.0.1:5000/api/login', formData);
      if (res.status === 200) {
        
        // --- UPDATED PART ---
        // Save user ID so we can enroll in courses later
        localStorage.setItem('userRole', res.data.role); 
        localStorage.setItem('userId', res.data.id); // <--- NEW: Saves the ID
        // --------------------

        navigate('/dashboard');
      }
    } catch (err) {
      alert("Invalid Email or Password!");
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      
      {/* Left Side - Visual */}
      <div className="hidden lg:flex w-1/2 bg-teal-900 items-center justify-center text-white p-12 relative overflow-hidden">
        {/* Abstract shapes for decoration */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-teal-800 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-teal-600 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        
        <div className="relative z-10 max-w-md text-center">
          <GraduationCap size={80} className="mb-6 mx-auto text-teal-300" />
          <h1 className="text-4xl font-bold mb-4">Welcome Back!</h1>
          <p className="text-teal-200 text-lg">
            Ready to continue your learning journey? Your dashboard is waiting for you.
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
          <div className="flex items-center gap-2 text-teal-800 font-bold text-2xl mb-8">
            <GraduationCap /> EduPortal
          </div>
          
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Log In</h2>
          <p className="text-slate-500 mb-8">Please enter your details.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <input 
                className="w-full border border-slate-300 p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none transition" 
                type="email" 
                placeholder="student@university.edu"
                onChange={e => setFormData({...formData, email: e.target.value})} 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input 
                className="w-full border border-slate-300 p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none transition" 
                type="password" 
                placeholder="••••••••"
                onChange={e => setFormData({...formData, password: e.target.value})} 
              />
            </div>

            <button className="w-full bg-teal-600 text-white py-3 rounded-lg font-bold hover:bg-teal-700 transition flex items-center justify-center gap-2 shadow-lg shadow-teal-100">
              <LogIn size={20} /> Log In
            </button>
          </form>
          
          <p className="mt-8 text-center text-slate-500 text-sm">
            Don't have an account? <Link to="/signup" className="text-teal-600 font-bold hover:underline">Sign up for free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}