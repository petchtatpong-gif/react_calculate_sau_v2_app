// ==========================================
// components/Footer.js - Footer Component
// แสดงด้านล่างทุกหน้า
// - ข้อความลิขสิทธิ์ @2026 SAU
// - ชื่อผู้สร้าง
// - ปุ่มกลับหน้าแรก
// ==========================================

import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Footer.css';

function Footer() {
  // useNavigate ใช้สำหรับเปลี่ยนหน้าโดยไม่ต้องคลิกลิงก์
  const navigate = useNavigate();

  // ฟังก์ชันกลับหน้าแรก
  const goHome = () => {
    navigate('/');
  };

  return (
    <footer className="footer">

      {/* บรรทัดที่ 1: ลิขสิทธิ์ */}
      <p className="footer-copy">@2026 SAU. All right reserved</p>

      {/* บรรทัดที่ 2: ผู้สร้าง */}
      <p className="footer-creator">Create by Tatpong</p>

      {/* ปุ่มกลับหน้าแรก */}
      <div className="footer-btn-wrap">
        <button className="footer-btn" onClick={goHome}>
          ← กลับหน้าแรก
        </button>
      </div>

    </footer>
  );
}

export default Footer;
