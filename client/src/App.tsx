import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './components/home/Home';
import Loginform from './components/loginform/Loginform';
import Dashboard from './components/dashboard/Dashboard';
import Register from './components/register/Register';

function App() {
  return (
    <Router>
      <Routes>
        {/* 1. Home Route */}
        <Route path="/" element={<Home />} />
        
        {/* 2. Login Route */}
        <Route path="/login" element={<Loginform />} />
        
        {/* 3. Dashboard Route */}
        <Route path="/dashboard" element={<Dashboard />} />
     
      <Route path="/register" element={<Register/>} />
     
      </Routes>
    </Router>
  );
}

export default App;