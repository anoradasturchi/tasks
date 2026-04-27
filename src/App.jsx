import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom'; // BrowserRouter bu yerdan olib tashlandi
import Login from './Login';
import Home from './Home';

function App() {
  const isAuthenticated = localStorage.getItem("isLoggedIn") === "true";

  return (
    // <Router> tegi bu yerda kerak emas, chunki u main.jsx da bor
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route 
        path="/home" 
        element={isAuthenticated ? <Home /> : <Navigate to="/login" />} 
      />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;