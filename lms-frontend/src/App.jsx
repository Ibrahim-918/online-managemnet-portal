import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import all your pages
import Home from './pages/Home';
import Signup from './pages/Signup';
import Login from './pages/login';
import Dashboard from './pages/Dashboard';
import CourseDetail from './pages/CourseDetail';
import Explore from './pages/Explore';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Protected App Pages */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/course/:id" element={<CourseDetail />} />
        <Route path="/explore" element={<Explore />} />
      </Routes>
    </BrowserRouter>
  );
}

// THIS LINE WAS MISSING:
export default App;