import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BookOpen, Search, GraduationCap, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Explore() {
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    // Fetch ALL courses
    axios.get('http://127.0.0.1:5000/api/courses')
      .then(res => setCourses(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleEnroll = async (courseId) => {
    if (!userId) return navigate('/login');
    try {
      await axios.post('http://127.0.0.1:5000/api/enroll', {
        user_id: userId,
        course_id: courseId
      });
      alert("Enrolled Successfully!");
      navigate('/dashboard'); // Go back to see your new course
    } catch (err) {
      alert("You are already enrolled in this course.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans p-8">
      <header className="max-w-6xl mx-auto mb-8 flex justify-between items-center">
        <div>
           <Link to="/dashboard" className="flex items-center gap-2 text-teal-600 mb-2 hover:underline">
             <ArrowLeft size={18} /> Back to Dashboard
           </Link>
           <h1 className="text-3xl font-bold text-gray-900">Explore Courses</h1>
           <p className="text-gray-500">Find your next subject to master.</p>
        </div>
        <div className="bg-white p-3 rounded-full shadow-sm border border-gray-200 text-gray-400">
           <Search size={24} />
        </div>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map(c => (
          <div key={c.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col hover:shadow-md transition">
            {/* 1. CHANGED: Icon Background is now Teal */}
            <div className="bg-teal-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-teal-600">
              <GraduationCap size={24} />
            </div>
            <h3 className="font-bold text-xl text-gray-800">{c.title}</h3>
            <p className="text-gray-500 text-sm mt-1 mb-6">Instructor: {c.teacher}</p>
            
            {/* 2. CHANGED: Button is now Teal */}
            <button 
              onClick={() => handleEnroll(c.id)}
              className="mt-auto w-full bg-teal-600 text-white py-2 rounded-lg font-bold hover:bg-teal-700 transition shadow-sm"
            >
              Enroll Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}