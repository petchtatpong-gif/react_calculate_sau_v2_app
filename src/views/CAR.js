// ==========================================
// views/CAR.js - หน้าคำนวณค่างวดรถยนต์
//
// สูตรคำนวณค่างวด (Monthly Payment):
//   ใช้สูตรผ่อนชำระแบบดอกเบี้ยลดต้นลดดอก
//   M = P × [r(1+r)^n] / [(1+r)^n - 1]
//
//   โดยที่:
//     M = ค่างวดต่อเดือน (บาท)
//     P = ยอดเงินกู้ (ราคารถ - เงินดาวน์)
//     r = อัตราดอกเบี้ยต่อเดือน (ดอกเบี้ยต่อปี / 12 / 100)
//     n = จำนวนงวด (เดือน)
//
// ตัวอย่าง:
//   ราคารถ 500,000 บาท, ดาวน์ 100,000 บาท
//   ดอกเบี้ย 3.5% ต่อปี, ผ่อน 60 เดือน
//   P = 400,000, r = 3.5/12/100 = 0.002917
//   M = 400,000 × [0.002917×(1.002917)^60] / [(1.002917)^60 - 1]
//     ≈ 7,273 บาท/เดือน
// ==========================================

import React, { useState } from 'react';
import './Calculate.css';
import carImg from './CAR.jpg';

// ===== รายการตัวเลือกจำนวนงวด =====
// Dropdown: 24, 36, 48, 60, 72, 84 เดือน
const INSTALLMENT_OPTIONS = [24, 36, 48, 60, 72, 84];

function CAR() {
  // ===== State: ค่า input =====
  const [price, setPrice]       = useState('');     // ราคารถ (บาท)
  const [downPayment, setDown]  = useState('');     // เงินดาวน์ (บาท)
  const [interestRate, setRate] = useState('');     // ดอกเบี้ยต่อปี (%)
  const [months, setMonths]     = useState(60);     // จำนวนงวด (เดือน)

  // ===== State: ผลลัพธ์ =====
  const [result, setResult] = useState(null);
  const [error, setError]   = useState('');

  // ==========================================
  // ฟังก์ชัน: คำนวณค่างวดรถ
  // ==========================================
  const calculate = (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    // แปลงค่า input เป็นตัวเลข
    const p      = parseFloat(price);
    const down   = parseFloat(downPayment) || 0; // เงินดาวน์ถ้าไม่กรอก = 0
    const rate   = parseFloat(interestRate);
    const n      = parseInt(months);

    // ตรวจสอบ input
    if (!p || !rate || p <= 0 || rate <= 0) {
      setError('กรุณากรอกราคารถและอัตราดอกเบี้ยให้ถูกต้อง');
      return;
    }
    if (down >= p) {
      setError('เงินดาวน์ต้องน้อยกว่าราคารถ');
      return;
    }

    // ===== คำนวณยอดจัด (ยอดที่ต้องกู้) =====
    // ยอดจัด = ราคารถ - เงินดาวน์
    const principal = p - down;

    // ===== แปลงอัตราดอกเบี้ยต่อปี → ต่อเดือน =====
    // r = (ดอกเบี้ยต่อปี / 100) / 12
    const r = (rate / 100) / 12;

    // ===== คำนวณค่างวดต่อเดือน =====
    // สูตร: M = P × [r(1+r)^n] / [(1+r)^n - 1]
    let monthly;
    if (r === 0) {
      // กรณีดอกเบี้ย 0% หาร n เท่าเฉยๆ
      monthly = principal / n;
    } else {
      const pow = Math.pow(1 + r, n); // (1+r)^n
      monthly = principal * (r * pow) / (pow - 1);
    }

    // ===== คำนวณยอดรวมและดอกเบี้ยรวม =====
    const totalPayment  = monthly * n;           // ยอดชำระทั้งหมด
    const totalInterest = totalPayment - principal; // ดอกเบี้ยรวม = ยอดทั้งหมด - เงินต้น

    // บันทึกผล
    setResult({ monthly, principal, totalPayment, totalInterest, n });
  };

  return (
    <div className="calc-container">

      {/* รูปภาพประจำหน้า */}
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <img src={carImg} alt="CAR" style={{ maxWidth: '150px', borderRadius: '8px' }} />
      </div>

      {/* หัวหน้า */}
      <h2 className="calc-title">🚗 คำนวณค่างวดรถยนต์ (CAR)</h2>
      <p className="calc-formula">
        สูตร: <strong>M = P × [r(1+r)ⁿ] ÷ [(1+r)ⁿ − 1]</strong>
      </p>

      {/* ===== Form กรอกข้อมูล ===== */}
      <form className="calc-card" onSubmit={calculate}>

        {/* ราคารถ */}
        <div className="field">
          <label>ราคารถยนต์ (บาท)</label>
          <input
            type="number"
            placeholder="เช่น 500000"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            min="1"
          />
        </div>

        {/* เงินดาวน์ */}
        <div className="field">
          <label>เงินดาวน์ (บาท)</label>
          <input
            type="number"
            placeholder="เช่น 100000 (ถ้าไม่มีดาวน์ใส่ 0)"
            value={downPayment}
            onChange={(e) => setDown(e.target.value)}
            min="0"
          />
        </div>

        {/* อัตราดอกเบี้ย */}
        <div className="field">
          <label>อัตราดอกเบี้ยต่อปี (%)</label>
          <input
            type="number"
            placeholder="เช่น 3.5"
            value={interestRate}
            onChange={(e) => setRate(e.target.value)}
            step="0.1"
            min="0"
          />
        </div>

        {/* Dropdown จำนวนงวด */}
        <div className="field">
          <label>จำนวนงวด</label>
          <select
            value={months}
            onChange={(e) => setMonths(parseInt(e.target.value))} /* เปลี่ยน state เมื่อเลือก */
          >
            {/* วนสร้าง option จาก INSTALLMENT_OPTIONS array */}
            {INSTALLMENT_OPTIONS.map((m) => (
              <option key={m} value={m}>{m} เดือน</option>
            ))}
          </select>
        </div>

        {/* ปุ่มคำนวณ */}
        <button type="submit" className="calc-btn">
          คำนวณค่างวด
        </button>

        {/* Error */}
        {error && <p className="calc-error">{error}</p>}

        {/* ===== ผลลัพธ์ ===== */}
        {result && (
          <div className="result-box">

            {/* ค่างวดต่อเดือน (ผลหลัก) */}
            <p className="result-label">ค่างวดต่อเดือน</p>
            <p className="result-value">
              {Math.round(result.monthly).toLocaleString('th-TH')}
              <span className="result-unit"> บาท/เดือน</span>
            </p>

            {/* รายละเอียดการผ่อน */}
            <div className="result-grid" style={{ marginTop: '12px' }}>

              {/* ยอดจัด (เงินต้น) */}
              <div className="mini-card">
                <p className="mini-label">ยอดจัดรถ</p>
                <p className="mini-val">
                  {result.principal.toLocaleString('th-TH')}
                  <span className="mini-unit"> บาท</span>
                </p>
              </div>

              {/* ดอกเบี้ยรวม */}
              <div className="mini-card">
                <p className="mini-label">ดอกเบี้ยรวม</p>
                <p className="mini-val">
                  {Math.round(result.totalInterest).toLocaleString('th-TH')}
                  <span className="mini-unit"> บาท</span>
                </p>
              </div>

              {/* ยอดชำระทั้งหมด */}
              <div className="mini-card">
                <p className="mini-label">ยอดชำระทั้งหมด</p>
                <p className="mini-val">
                  {Math.round(result.totalPayment).toLocaleString('th-TH')}
                  <span className="mini-unit"> บาท</span>
                </p>
              </div>

              {/* จำนวนงวด */}
              <div className="mini-card">
                <p className="mini-label">จำนวนงวด</p>
                <p className="mini-val">
                  {result.n}
                  <span className="mini-unit"> เดือน</span>
                </p>
              </div>

            </div>
          </div>
        )}
      </form>

    </div>
  );
}

export default CAR;
