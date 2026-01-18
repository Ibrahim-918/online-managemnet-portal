import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { PlusCircle, BookOpen, GraduationCap, Layout, LogOut, User, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState('');
  const [teacher, setTeacher] = useState('');
  const [role, setRole] = useState('Student'); 
  
  const navigate = useNavigate();

  useEffect(() => {
    const savedRole = localStorage.getItem('userRole');
    const savedId = localStorage.getItem('userId'); // Get User ID

    if (!savedRole || !savedId) {
      navigate('/login'); 
    } else {
      setRole(savedRole);
    }
    
    // FETCH ONLY ENROLLED COURSES
    fetchMyCourses(savedId); 
  }, []);

  const fetchMyCourses = (userId) => {
    // UPDATED URL: Gets only courses for this specific user
    axios.get(`http://127.0.0.1:5000/api/my-courses/${userId}`)
      .then(res => setCourses(res.data))
      .catch(err => console.error(err));
  };

  const addCourse = async (e) => {
    e.preventDefault();
    if (!title || !teacher) return;
    
    // Note: This still adds to the global list. 
    // Ideally, a teacher is automatically enrolled in their own course, 
    // but for now, we just create it.
    await axios.post('http://127.0.0.1:5000/api/courses', { title, teacher });
    setTitle('');
    setTeacher('');
    // Refreshing might not show the new course immediately in "My Courses" 
    // unless we also auto-enroll the teacher. 
    // For now, this is fine.
    alert("Course Created! Go to Explore to see it.");
  };

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    navigate('/'); 
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 bg-teal-800 text-white flex flex-col hidden md:flex">
        <div className="p-6 text-2xl font-bold flex items-center gap-2">
          <GraduationCap /> EduPortal
        </div>
        
        <div className="px-6 py-2 text-teal-200 text-sm font-semibold uppercase tracking-wider">
           {role} Dashboard
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <div className="flex items-center gap-3 bg-teal-700 px-4 py-3 rounded-lg cursor-pointer">
            <Layout size={20} /> Dashboard
          </div>
          
          {/* NEW EXPLORE BUTTON */}
          <Link to="/explore" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-teal-700 cursor-pointer text-teal-100 transition">
             <Search size={20} /> Explore New
          </Link>
        </nav>

        <div className="p-4 border-t border-teal-700">
          <button onClick={handleLogout} className="flex items-center gap-2 text-teal-200 hover:text-white w-full text-left">
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">My Learning</h1>
          <div className="flex items-center gap-2 text-gray-600 bg-white px-4 py-2 rounded-full shadow-sm">
            <User size={18} />
            <span>Welcome, {role}</span>
          </div>
        </header>

        {/* Teacher Panel */}
        {role === 'Teacher' && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
            <h2 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2">
              <PlusCircle className="text-teal-600"/> Create New Course
            </h2>
            <form onSubmit={addCourse} className="flex gap-4">
              <input 
                className="border border-gray-300 p-3 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-teal-500" 
                placeholder="Course Title" 
                value={title} 
                onChange={e => setTitle(e.target.value)} 
              />
              <input 
                className="border border-gray-300 p-3 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-teal-500" 
                placeholder="Teacher Name" 
                value={teacher} 
                onChange={e => setTeacher(e.target.value)} 
              />
              <button className="bg-teal-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-teal-700 transition">
                Create
              </button>
            </form>
          </div>
        )}

        {/* Empty State vs Course List */}
        {courses.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
             <BookOpen size={48} className="mx-auto text-gray-300 mb-4"/>
             <h3 className="text-xl font-bold text-gray-600">You haven't enrolled in any courses yet.</h3>
             <Link to="/explore" className="text-teal-600 font-bold hover:underline mt-2 inline-block">
               Browse Courses →
             </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map(c => (
              <Link to={`/course/${c.id}`} key={c.id} className="block h-full group">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-teal-200 transition cursor-pointer h-full relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-2 h-full bg-teal-600"></div>
                  <div className="bg-teal-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-teal-700 group-hover:scale-110 transition">
                    <BookOpen size={24} />
                  </div>
                  <h3 className="font-bold text-lg text-gray-800 group-hover:text-teal-700 transition">{c.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">Instructor: {c.teacher}</p>
                  
                  <div className="mt-4 w-full bg-gray-100 rounded-full h-1.5">
                     <div className="bg-teal-500 h-1.5 rounded-full" style={{width: '0%'}}></div> 
                  </div>
                  <p className="text-xs text-gray-400 mt-2">0% Completed</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}