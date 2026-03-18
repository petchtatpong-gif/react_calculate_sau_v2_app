// ==========================================
// index.js - จุดเริ่มต้นของแอปพลิเคชัน
// ทำหน้าที่ render App component ลงใน HTML
// ==========================================

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
