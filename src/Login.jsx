import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  // Email o'rniga ismni ham qabul qilamiz
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSave = (e) => {
    e.preventDefault();
    
    if (userName && password) {
      // 1. Avvaldan bor bo'lgan hamma foydalanuvchilarni olamiz
      const existingUsers = JSON.parse(localStorage.getItem("allUsers") || "[]");
      
      // 2. Agar bu ism ro'yxatda bo'lmasa, yangi ismni massivga qo'shamiz
      if (!existingUsers.includes(userName)) {
        existingUsers.push(userName);
        localStorage.setItem("allUsers", JSON.stringify(existingUsers));
      }

      // 3. Hozirgi kirgan odamni ham alohida saqlaymiz
      localStorage.setItem("currentUser", userName);
      localStorage.setItem("isLoggedIn", "true");
      
      // Home sahifasiga o'tish
      navigate('/home'); 
    } else {
      alert("Iltimos, maydonlarni toldiring!");
    }
  };

  const styles = {
    wrapper: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#f8f9fb',
      fontFamily: 'sans-serif',
      padding: '20px',
    },
    card: {
      width: '100%',
      maxWidth: '380px',
      backgroundColor: '#ffffff',
      padding: '40px 32px',
      borderRadius: '12px',
      border: '1px solid #eef0f3',
      boxShadow: '0 10px 25px rgba(0,0,0,0.03)',
    },
    title: {
      fontSize: '26px',
      fontWeight: '700',
      color: '#111827',
      textAlign: 'center',
      margin: '0 0 8px 0',
    },
    subtitle: {
      fontSize: '14px',
      color: '#6b7280',
      textAlign: 'center',
      marginBottom: '32px',
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      marginBottom: '16px',
      borderRadius: '8px',
      border: '1px solid #d1d5db',
      fontSize: '15px',
      outline: 'none',
      boxSizing: 'border-box',
    },
    options: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '13px',
      marginBottom: '24px',
      color: '#6b7280',
    },
    button: {
      width: '100%',
      padding: '13px',
      backgroundColor: '#4c82f7',
      color: '#fff',
      border: 'none',
      borderRadius: '8px',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
    },
    footer: {
      textAlign: 'center',
      marginTop: '28px',
      fontSize: '14px',
      color: '#6b7280',
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>Sign In</h2>
        <p style={styles.subtitle}>Enter your credentials to continue</p>

        <form onSubmit={handleSave}>
          <input 
            type="text" 
            placeholder="Username (Aziza, Anora...)" 
            style={styles.input}
            onChange={(e) => setUserName(e.target.value)}
            required 
          />
          
          <div style={{ position: 'relative' }}>
            <input 
              type="password" 
              placeholder="Password" 
              style={styles.input}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
            <span style={{ position: 'absolute', right: '12px', top: '12px', cursor: 'pointer', color: '#9ca3af' }}>👁️</span>
          </div>

          <div style={styles.options}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#" style={{ color: '#4c82f7', textDecoration: 'none' }}>Forgot password?</a>
          </div>

          <button type="submit" style={styles.button}>
            Sign In
          </button>
        </form>

        <p style={styles.footer}>
          Don't have an account? <a href="#" style={{ color: '#4c82f7', textDecoration: 'none', fontWeight: '600' }}>Create one</a>
        </p>
      </div>
    </div>
  );
};

export default Login;