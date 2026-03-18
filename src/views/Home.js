// ==========================================
// views/Home.js - หน้าแรก
// แสดงการ์ด 3 ใบลิงก์ไปยัง BMI, BMR, CAR
// ==========================================

import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import bmiImg from './BMI.jpg';
import bmrImg from './BMR.jpg';
import carImg from './CAR.jpg';
import homeImg from './Home.jpg';

function Home() {
  // useNavigate สำหรับเปลี่ยนหน้าเมื่อคลิกการ์ด
  const navigate = useNavigate();

  // รายการเมนูหน้าหลัก
  const menuItems = [
    {
      img: bmiImg,
      title: 'BMI',
      desc: 'คำนวณดัชนีมวลกาย',
      path: '/bmi',
    },
    {
      img: bmrImg,
      title: 'BMR',
      desc: 'อัตราการเผาผลาญพื้นฐาน',
      path: '/bmr',
    },
    {
      img: carImg,
      title: 'CAR',
      desc: 'คำนวณค่างวดรถยนต์',
      path: '/car',
    },
  ];

  return (
    <div className="home-container">

      {/* Banner หัวหน้า */}
      <div className="home-hero">
        <img 
          src={homeImg} 
          alt="Home" 
          style={{ maxWidth: '150px', borderRadius: '8px', marginBottom: '1rem' }} 
        />
        <h1>เครื่องมือคำนวณออนไลน์</h1>
        <p>เครื่องมือคำนวณสุขภาพและการเงิน BMI · BMR · CAR</p>
      </div>

      {/* กริดการ์ดเมนู */}
      <div className="home-grid">
        {menuItems.map((item) => (
          <div
            key={item.path}
            className="home-card"
            onClick={() => navigate(item.path)} /* คลิกการ์ดเปลี่ยนหน้า */
          >
            <div className="home-card-icon">
              <img src={item.img} alt={item.title} style={{ width: '64px', borderRadius: '8px' }} />
            </div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Home;
