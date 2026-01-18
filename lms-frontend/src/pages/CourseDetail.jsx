import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { PlayCircle, ArrowLeft, Plus, FileText } from 'lucide-react';

export default function CourseDetail() {
  const { id } = useParams(); // Get the ID from the URL (e.g., /course/1)
  const [course, setCourse] = useState(null);
  const [role, setRole] = useState('Student');
  
  // Form State
  const [lecTitle, setLecTitle] = useState('');
  const [lecContent, setLecContent] = useState('');

  useEffect(() => {
    setRole(localStorage.getItem('userRole') || 'Student');
    fetchDetails();
  }, []);

  const fetchDetails = () => {
    axios.get(`http://127.0.0.1:5000/api/courses/${id}`)
      .then(res => setCourse(res.data))
      .catch(err => console.error(err));
  };

  const addLecture = async (e) => {
    e.preventDefault();
    await axios.post('http://127.0.0.1:5000/api/lectures', {
      course_id: id,
      title: lecTitle,
      content: lecContent
    });
    setLecTitle('');
    setLecContent('');
    fetchDetails(); // Refresh list
  };

  if (!course) return <div className="p-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-50 font-sans p-8">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-6">
        <Link to="/dashboard" className="flex items-center gap-2 text-teal-600 mb-4 hover:underline">
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>
        <h1 className="text-4xl font-bold text-gray-900">{course.title}</h1>
        <p className="text-gray-500 text-lg">Instructor: {course.teacher}</p>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* LEFT: Lecture List */}
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Course Content</h2>
          
          {course.lectures.length === 0 ? (
            <div className="p-6 bg-white rounded-xl border border-dashed border-gray-300 text-center text-gray-500">
              No lectures yet. Stay tuned!
            </div>
          ) : (
            course.lectures.map((lec) => (
              <div key={lec.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition cursor-pointer">
                <div className="bg-teal-100 p-3 rounded-full text-teal-700 mt-1">
                  <PlayCircle size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{lec.title}</h3>
                  <p className="text-gray-600 mt-2">{lec.content}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* RIGHT: Teacher Panel */}
        {role === 'Teacher' && (
          <div className="bg-white p-6 rounded-xl shadow-lg border border-teal-100 h-fit">
            <h3 className="font-bold text-lg text-teal-800 mb-4 flex items-center gap-2">
              <Plus size={20} /> Add New Lesson
            </h3>
            <form onSubmit={addLecture} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">Lesson Title</label>
                <input 
                  className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none" 
                  value={lecTitle} onChange={e => setLecTitle(e.target.value)} placeholder="e.g. Intro to Python"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">Content / URL</label>
                <textarea 
                  className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none" 
                  rows="3"
                  value={lecContent} onChange={e => setLecContent(e.target.value)} placeholder="Video link or summary..."
                />
              </div>
              <button className="w-full bg-teal-600 text-white py-2 rounded-lg font-bold hover:bg-teal-700 transition">
                Publish Lesson
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}