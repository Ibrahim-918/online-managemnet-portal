import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export default function Signup() {
  const [formData, setFormData] = useState({ email: '', password: '', role: 'Student' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://127.0.0.1:5000/api/signup', formData);
      navigate('/dashboard');
    } catch (err) {
      alert("Error: User might already exist.");
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      
      {/* Left Side - Visual */}
      <div className="hidden lg:flex w-1/2 bg-teal-800 items-center justify-center text-white p-12">
        <div className="max-w-md">
          <GraduationCap size={64} className="mb-6 opacity-80" />
          <h1 className="text-4xl font-bold mb-4">Join the Community</h1>
          <p className="text-teal-100 text-lg">Manage your academic life with clarity and focus.</p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Create Account</h2>
          <p className="text-slate-500 mb-8">Enter your details to get started.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <input 
                className="w-full border border-slate-300 p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none" 
                type="email" 
                placeholder="student@university.edu"
                onChange={e => setFormData({...formData, email: e.target.value})} 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input 
                className="w-full border border-slate-300 p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none" 
                type="password" 
                placeholder="••••••••"
                onChange={e => setFormData({...formData, password: e.target.value})} 
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">I am a...</label>
              <select 
                className="w-full border border-slate-300 p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:outline-none bg-white"
                onChange={e => setFormData({...formData, role: e.target.value})}
              >
                <option value="Student">Student</option>
                <option value="Teacher">Teacher</option>
              </select>
            </div>

            <button className="w-full bg-teal-600 text-white py-3 rounded-lg font-bold hover:bg-teal-700 transition mt-6">
              Sign Up
            </button>
          </form>
          
          <p className="mt-6 text-center text-slate-500 text-sm">
            Already have an account? <Link to="/" className="text-teal-600 font-bold hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}