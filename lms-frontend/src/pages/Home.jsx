import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, ArrowRight, BookOpen, Users, Award, Star } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900">
      
      {/* --- NAVBAR (Updated: Links Removed) --- */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-2 text-teal-700 font-bold text-2xl">
            <div className="bg-teal-600 text-white p-1.5 rounded-lg">
              <GraduationCap size={24} />
            </div>
            <span>EduPortal</span>
          </div>

          {/* Right Side Buttons */}
          <div className="flex gap-4">
            <Link to="/login" className="text-teal-700 font-semibold py-2 px-4 hover:bg-teal-50 rounded-lg transition">
              Log In
            </Link>
            <Link to="/signup" className="bg-teal-600 text-white px-5 py-2.5 rounded-lg font-bold hover:bg-teal-700 transition shadow-lg shadow-teal-200">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Text Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-2 rounded-full text-sm font-semibold border border-teal-100">
              <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse"></span>
              New Semester is Live
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight">
              Master Your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500">
                Academic Journey
              </span>
            </h1>
            <p className="text-xl text-slate-600 max-w-lg leading-relaxed">
              Seamlessly manage courses, track grades, and submit assignments. 
              The all-in-one platform designed for modern students.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/signup" className="bg-teal-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-teal-700 transition shadow-xl shadow-teal-100 flex items-center justify-center gap-2">
                Join for Free <ArrowRight size={20} />
              </Link>
              <button className="px-8 py-4 rounded-xl font-bold text-slate-700 border border-slate-200 hover:bg-white hover:border-slate-300 transition bg-white">
                View Demo
              </button>
            </div>
            
            {/* Trusted Users Section */}
            <div className="flex items-center gap-4 text-sm text-slate-500 pt-4">
              <div className="flex -space-x-3">
                <img src="https://i.pravatar.cc/100?img=1" alt="User" className="w-10 h-10 rounded-full border-2 border-white" />
                <img src="https://i.pravatar.cc/100?img=5" alt="User" className="w-10 h-10 rounded-full border-2 border-white" />
                <img src="https://i.pravatar.cc/100?img=8" alt="User" className="w-10 h-10 rounded-full border-2 border-white" />
                <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-xs font-bold text-slate-600">
                  +2k
                </div>
              </div>
              <div className="flex flex-col">
                 <div className="flex text-amber-400">
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                 </div>
                 <p>Trusted by 10,000+ students</p>
              </div>
            </div>
          </div>

          {/* Right: Visual Graphic */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-teal-100 to-emerald-100 rounded-full blur-3xl opacity-50"></div>
            <div className="relative bg-white p-8 rounded-2xl shadow-2xl border border-slate-100">
              
              <div className="flex justify-between items-center mb-8 border-b border-slate-50 pb-4">
                <div>
                   <h3 className="font-bold text-lg text-slate-800">My Schedule</h3>
                   <p className="text-slate-400 text-xs">Today, Jan 17</p>
                </div>
                <div className="h-10 w-10 bg-teal-50 rounded-full flex items-center justify-center text-teal-600">
                   <Users size={20} />
                </div>
              </div>

              <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-white text-blue-600 shadow-sm">
                      <BookOpen size={24} />
                    </div>
                    <div>
                      <div className="font-bold text-slate-800">Web Development</div>
                      <div className="text-xs text-slate-500">Assignment Due: 5:00 PM</div>
                    </div>
                    <div className="ml-auto text-teal-600 font-bold bg-white px-2 py-1 rounded text-sm shadow-sm">A+</div>
                  </div>

                  <div className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-100">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-teal-50 text-teal-600">
                      <Award size={24} />
                    </div>
                    <div>
                      <div className="font-bold text-slate-800">Data Science 101</div>
                      <div className="text-xs text-slate-500">Live Lecture • Now</div>
                    </div>
                    <div className="ml-auto text-orange-500 font-bold text-sm">Live</div>
                  </div>

                  <div className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-100">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-purple-50 text-purple-600">
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <div className="font-bold text-slate-800">Python Basics</div>
                      <div className="text-xs text-slate-500">Quiz Tomorrow</div>
                    </div>
                    <div className="ml-auto text-slate-400 font-bold text-sm">B+</div>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="bg-teal-800 py-16 text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: "Active Students", value: "12k+" },
            { label: "Courses", value: "150+" },
            { label: "Instructors", value: "45+" },
            { label: "Satisfaction", value: "99%" },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-4xl font-bold mb-2 text-teal-200">{stat.value}</div>
              <div className="text-teal-100 opacity-80">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Everything you need to succeed</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Stop juggling multiple apps. Get your assignments, grades, and schedule in one beautiful dashboard.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <BookOpen />, title: "Course Management", desc: "Access all your lectures and notes in one organized place." },
              { icon: <Award />, title: "Grade Tracking", desc: "Real-time updates on your GPA and assignment scores." },
              { icon: <Users />, title: "Collaborative Groups", desc: "Connect with classmates and work on group projects easily." }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition border border-slate-100 group">
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-teal-600 mb-6 group-hover:bg-teal-600 group-hover:text-white transition">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-white font-bold text-xl">
            <GraduationCap /> EduPortal
          </div>
          <div className="text-sm">
            © 2026 EduPortal Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}