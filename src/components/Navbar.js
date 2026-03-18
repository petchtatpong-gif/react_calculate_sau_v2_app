// ==========================================
// components/Navbar.js - Navigation Bar
// แสดง Navbar สีน้ำเงินด้านบนทุกหน้า
// ใช้ NavLink จาก react-router-dom
// เพื่อไฮไลต์เมนูที่กำลังใช้งาน (active)
// ==========================================

import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    // nav element หลัก มี className สำหรับจัด style สีน้ำเงิน
    <nav className="navbar">

      {/* ชื่อแบรนด์ด้านซ้าย */}
      <span className="navbar-brand">SAU Health</span>

      {/* กลุ่มลิงก์เมนู */}
      <div className="navbar-links">

        {/* NavLink จะเพิ่ม class "active" อัตโนมัติเมื่อ path ตรง */}

        {/* หน้าแรก - ใช้ end เพื่อไม่ให้ match กับ path ลูกอื่น */}
        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          หน้าแรก
        </NavLink>

        {/* หน้า BMI */}
        <NavLink to="/bmi" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          หน้า BMI
        </NavLink>

        {/* หน้า BMR */}
        <NavLink to="/bmr" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          หน้า BMR
        </NavLink>

        {/* หน้า CAR */}
        <NavLink to="/car" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          หน้า CAR
        </NavLink>

      </div>
    </nav>
  );
}

export default Navbar;
