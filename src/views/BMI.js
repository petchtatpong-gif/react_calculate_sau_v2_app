// ==========================================
// views/BMI.js - หน้าคำนวณ BMI
//
// สูตรคำนวณ BMI:
//   BMI = น้ำหนัก (กิโลกรัม) / ส่วนสูง (เมตร)²
//
// ตัวอย่าง:
//   น้ำหนัก 65 กก., ส่วนสูง 170 ซม. (= 1.70 ม.)
//   BMI = 65 / (1.70 × 1.70) = 65 / 2.89 = 22.49
// ==========================================

import React, { useState } from 'react';
import './Calculate.css'; // ใช้ CSS ร่วมกันทุกหน้าคำนวณ
import bmiImg from './BMI.jpg';

function BMI() {
  // ===== State: เก็บค่า input =====
  const [weight, setWeight] = useState('');     // น้ำหนัก (กก.)
  const [heightCm, setHeightCm] = useState(''); // ส่วนสูง (ซม.)

  // ===== State: เก็บผลลัพธ์การคำนวณ =====
  const [result, setResult] = useState(null);   // null = ยังไม่คำนวณ
  const [error, setError] = useState('');       // ข้อความ error

  // ==========================================
  // ฟังก์ชัน: คำนวณ BMI
  // เรียกเมื่อกดปุ่ม "คำนวณ BMI"
  // ==========================================
  const calculate = (e) => {
    e.preventDefault();
    // เคลียร์ผลเดิม
    setError('');
    setResult(null);

    // แปลง string เป็น float
    const w = parseFloat(weight);
    const hCm = parseFloat(heightCm);

    // ตรวจสอบ input ต้องไม่ว่างและต้องเป็นตัวเลขบวก
    if (!w || !hCm || w <= 0 || hCm <= 0) {
      setError('กรุณากรอกน้ำหนักและส่วนสูงให้ถูกต้อง');
      return;
    }

    // แปลงส่วนสูงจาก ซม. → เมตร
    const hM = hCm / 100;

    // ===== คำนวณ BMI =====
    // สูตร: BMI = น้ำหนัก(กก.) / ส่วนสูง(ม.)²
    const bmi = w / (hM * hM);

    // ===== จัดระดับ BMI =====
    let category = '';
    let color = '';

    if (bmi < 18.5) {
      category = 'น้ำหนักต่ำกว่าเกณฑ์';
      color = '#3b82f6'; // น้ำเงิน
    } else if (bmi < 23.0) {
      category = 'น้ำหนักปกติ';
      color = '#22c55e'; // เขียว
    } else if (bmi < 25.0) {
      category = 'น้ำหนักเกิน';
      color = '#eab308'; // เหลือง
    } else if (bmi < 30.0) {
      category = 'อ้วนระดับ 1';
      color = '#f97316'; // ส้ม
    } else {
      category = 'อ้วนระดับ 2';
      color = '#ef4444'; // แดง
    }

    // ===== คำนวณตำแหน่ง indicator บนแถบสี (0-100%) =====
    // แถบสี: < 18.5 = 0-28%, 18.5-23 = 28-48%, 23-25 = 48-63%, 25-30 = 63-83%, 30+ = 83-100%
    let pct = 0;
    if (bmi < 18.5)      pct = (bmi / 18.5) * 28;
    else if (bmi < 23)   pct = 28 + ((bmi - 18.5) / 4.5) * 20;
    else if (bmi < 25)   pct = 48 + ((bmi - 23) / 2) * 15;
    else if (bmi < 30)   pct = 63 + ((bmi - 25) / 5) * 20;
    else                 pct = Math.min(95, 83 + (bmi - 30) * 0.5);

    // บันทึกผลลัพธ์ใน state
    setResult({ bmi, category, color, pct });
  };

  return (
    <div className="calc-container">

      {/* รูปภาพประจำหน้า */}
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <img src={bmiImg} alt="BMI" style={{ maxWidth: '150px', borderRadius: '8px' }} />
      </div>

      {/* หัวหน้า */}
      <h2 className="calc-title">⚖️ คำนวณ BMI</h2>
      <p className="calc-formula">
        สูตร: <strong>BMI = น้ำหนัก (กก.) ÷ ส่วนสูง (ม.)²</strong>
      </p>

      {/* ===== Form กรอกข้อมูล ===== */}
      <form className="calc-card" onSubmit={calculate}>

        {/* Input: น้ำหนัก */}
        <div className="field">
          <label>น้ำหนัก (กิโลกรัม)</label>
          <input
            type="number"
            placeholder="เช่น 65"
            value={weight}
            onChange={(e) => setWeight(e.target.value)} /* อัปเดต state ทันที */
            min="1"
            max="300"
          />
        </div>

        {/* Input: ส่วนสูง */}
        <div className="field">
          <label>ส่วนสูง (เซนติเมตร)</label>
          <input
            type="number"
            placeholder="เช่น 170"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
            min="50"
            max="250"
          />
        </div>

        {/* ปุ่มคำนวณ */}
        <button type="submit" className="calc-btn">
          คำนวณ BMI
        </button>

        {/* แสดง error ถ้ามี */}
        {error && <p className="calc-error">{error}</p>}

        {/* ===== แสดงผลลัพธ์ (แสดงเมื่อ result ไม่เป็น null) ===== */}
        {result && (
          <div className="result-box">

            {/* ค่า BMI ที่คำนวณได้ */}
            <p className="result-label">ค่า BMI ของคุณ</p>
            <p className="result-value" style={{ color: result.color }}>
              {result.bmi.toFixed(2)}
              <span className="result-unit"> kg/m²</span>
            </p>

            {/* แถบสีบอกระดับ BMI */}
            <div className="bmi-bar">
              {/* indicator เคลื่อนตามค่า BMI */}
              <div
                className="bmi-indicator"
                style={{ left: `${result.pct}%`, borderColor: result.color }}
              />
            </div>

            {/* label ใต้แถบ */}
            <div className="bmi-bar-labels">
              <span>ต่ำ</span>
              <span>ปกติ</span>
              <span>เกิน</span>
              <span>อ้วน</span>
            </div>

            {/* สถานะ */}
            <p className="result-status" style={{ color: result.color }}>
              สถานะ: {result.category}
            </p>
          </div>
        )}
      </form>

      {/* ===== ตารางเกณฑ์ BMI ===== */}
      <div className="calc-card">
        <p className="section-label">เกณฑ์การประเมิน BMI</p>
        <table className="bmi-table">
          <tbody>
            <tr><td>น้อยกว่า 18.5</td><td style={{ color: '#3b82f6' }}>น้ำหนักต่ำกว่าเกณฑ์</td></tr>
            <tr><td>18.5 – 22.9</td><td style={{ color: '#22c55e' }}>น้ำหนักปกติ</td></tr>
            <tr><td>23.0 – 24.9</td><td style={{ color: '#eab308' }}>น้ำหนักเกิน</td></tr>
            <tr><td>25.0 – 29.9</td><td style={{ color: '#f97316' }}>อ้วนระดับ 1</td></tr>
            <tr><td>30.0 ขึ้นไป</td><td style={{ color: '#ef4444' }}>อ้วนระดับ 2</td></tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default BMI;
