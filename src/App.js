// ==========================================
// App.js - Root Component
// ทำหน้าที่เป็น Router หลักของแอป
// ใช้ react-router-dom v6 จัดการเส้นทาง
// ==========================================

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// นำเข้า Component ทั้งหมด
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './views/Home';
import BMI from './views/BMI';
import BMR from './views/BMR';
import CAR from './views/CAR';

// สไตล์หลักของ App
import './App.css';

function App() {
  return (
    // BrowserRouter ครอบทั้งแอปเพื่อให้ใช้ routing ได้
    <Router>
      <div className="app-wrapper">

        {/* ===== Navbar: แสดงด้านบนทุกหน้า ===== */}
        <Navbar />

        {/* ===== Main Content: เปลี่ยนตาม Route ===== */}
        <main className="app-main">
          <Routes>
            {/* หน้าแรก */}
            <Route path="/" element={<Home />} />

            {/* หน้าคำนวณ BMI */}
            <Route path="/bmi" element={<BMI />} />

            {/* หน้าคำนวณ BMR */}
            <Route path="/bmr" element={<BMR />} />

            {/* หน้าคำนวณค่างวดรถ CAR */}
            <Route path="/car" element={<CAR />} />
          </Routes>
        </main>

        {/* ===== Footer: แสดงด้านล่างทุกหน้า ===== */}
        <Footer />

      </div>
    </Router>
  );
}

export default App;
