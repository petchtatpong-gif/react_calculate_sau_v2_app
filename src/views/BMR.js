// ==========================================
// views/BMR.js - หน้าคำนวณ BMR
//
// สูตรคำนวณ BMR (Basal Metabolic Rate)
// = พลังงานขั้นต่ำที่ร่างกายต้องการต่อวัน
//
// สูตรสำหรับ "ผู้ชาย":
//   BMR = 66 + (13.7 × น้ำหนัก กก.) + (5 × ส่วนสูง ซม.) - (6.8 × อายุ)
//
// สูตรสำหรับ "ผู้หญิง":
//   BMR = 665 + (9.6 × น้ำหนัก กก.) + (1.8 × ส่วนสูง ซม.) - (4.7 × อายุ)
//
// ตัวอย่างผู้ชาย น้ำหนัก 70 กก., สูง 175 ซม., อายุ 25 ปี:
//   BMR = 66 + (13.7×70) + (5×175) - (6.8×25)
//       = 66 + 959 + 875 - 170 = 1730 kcal/วัน
// ==========================================

import React, { useState } from 'react';
import './Calculate.css';
import bmrImg from './BMR.jpg';

function BMR() {
  // ===== State: ค่า input =====
  const [gender, setGender] = useState('male');  // เพศ: 'male' | 'female'
  const [weight, setWeight] = useState('');       // น้ำหนัก (กก.)
  const [heightCm, setHeightCm] = useState('');  // ส่วนสูง (ซม.)
  const [age, setAge] = useState('');             // อายุ (ปี)

  // ===== State: ผลลัพธ์ =====
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  // ==========================================
  // ฟังก์ชัน: คำนวณ BMR
  // ==========================================
  const calculate = (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    // แปลงค่า input เป็นตัวเลข
    const w = parseFloat(weight);
    const h = parseFloat(heightCm);
    const a = parseFloat(age);

    // ตรวจสอบ input
    if (!w || !h || !a || w <= 0 || h <= 0 || a <= 0) {
      setError('กรุณากรอกข้อมูลให้ครบถ้วนและถูกต้อง');
      return;
    }

    // ===== คำนวณ BMR ตามเพศ =====
    let bmr;

    if (gender === 'male') {
      // สูตรผู้ชาย: BMR = 66 + (13.7 × น้ำหนัก) + (5 × ส่วนสูง) - (6.8 × อายุ)
      bmr = 66 + (13.7 * w) + (5 * h) - (6.8 * a);
    } else {
      // สูตรผู้หญิง: BMR = 665 + (9.6 × น้ำหนัก) + (1.8 × ส่วนสูง) - (4.7 × อายุ)
      bmr = 665 + (9.6 * w) + (1.8 * h) - (4.7 * a);
    }

    // ===== คำนวณแคลอรีตามระดับกิจกรรม =====
    // ตัวคูณระดับกิจกรรม (Activity Factor)
    // - ไม่ออกกำลังกาย (Sedentary)         : BMR × 1.2
    // - ออกน้อย 1-3 วัน/สัปดาห์             : BMR × 1.375
    // - ปานกลาง 3-5 วัน/สัปดาห์             : BMR × 1.55
    // - หนักมาก 6-7 วัน/สัปดาห์             : BMR × 1.725
    const sedentary  = bmr * 1.2;    // ไม่ออกกำลังกาย
    const lightly    = bmr * 1.375;  // ออกน้อย
    const moderate   = bmr * 1.55;   // ปานกลาง
    const active     = bmr * 1.725;  // หนัก

    // บันทึกผล
    setResult({ bmr, sedentary, lightly, moderate, active, gender });
  };

  return (
    <div className="calc-container">

      {/* รูปภาพประจำหน้า */}
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <img src={bmrImg} alt="BMR" style={{ maxWidth: '150px', borderRadius: '8px' }} />
      </div>

      {/* หัวหน้า */}
      <h2 className="calc-title">🔥 คำนวณ BMR</h2>
      <p className="calc-formula">
        อัตราการเผาผลาญพลังงานพื้นฐาน (Basal Metabolic Rate)
      </p>

      {/* ===== Form กรอกข้อมูล ===== */}
      <form className="calc-card" onSubmit={calculate}>

        {/* เลือกเพศ */}
        <div className="field">
          <label>เพศ</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="gender"
                value="male"
                checked={gender === 'male'}
                onChange={() => setGender('male')}
              />
              ชาย
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="female"
                checked={gender === 'female'}
                onChange={() => setGender('female')}
              />
              หญิง
            </label>
          </div>
        </div>

        {/* น้ำหนัก */}
        <div className="field">
          <label>น้ำหนัก (กิโลกรัม)</label>
          <input
            type="number"
            placeholder="เช่น 65"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            min="1"
            max="300"
          />
        </div>

        {/* ส่วนสูง */}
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

        {/* อายุ */}
        <div className="field">
          <label>อายุ (ปี)</label>
          <input
            type="number"
            placeholder="เช่น 25"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            min="1"
            max="120"
          />
        </div>

        {/* ปุ่มคำนวณ */}
        <button type="submit" className="calc-btn">
          คำนวณ BMR
        </button>

        {/* Error */}
        {error && <p className="calc-error">{error}</p>}

        {/* ===== ผลลัพธ์ ===== */}
        {result && (
          <div className="result-box">

            {/* ค่า BMR พื้นฐาน */}
            <p className="result-label">ค่า BMR พื้นฐาน</p>
            <p className="result-value">
              {Math.round(result.bmr)}
              <span className="result-unit"> kcal/วัน</span>
            </p>

            {/* แสดงสูตรที่ใช้ */}
            <p className="result-note">
              {result.gender === 'male'
                ? 'สูตรผู้ชาย: 66 + (13.7×น้ำหนัก) + (5×ส่วนสูง) − (6.8×อายุ)'
                : 'สูตรผู้หญิง: 665 + (9.6×น้ำหนัก) + (1.8×ส่วนสูง) − (4.7×อายุ)'
              }
            </p>

            {/* แคลอรีตามระดับกิจกรรม */}
            <p className="section-label" style={{ marginTop: '14px' }}>
              แคลอรีตามระดับกิจกรรม
            </p>
            <div className="result-grid">

              {/* ไม่ออกกำลังกาย */}
              <div className="mini-card">
                <p className="mini-label">ไม่ออกกำลังกาย</p>
                <p className="mini-val">{Math.round(result.sedentary)} <span className="mini-unit">kcal</span></p>
              </div>

              {/* ออกน้อย */}
              <div className="mini-card">
                <p className="mini-label">ออกกำลังน้อย</p>
                <p className="mini-val">{Math.round(result.lightly)} <span className="mini-unit">kcal</span></p>
              </div>

              {/* ปานกลาง */}
              <div className="mini-card">
                <p className="mini-label">ออกกำลังปานกลาง</p>
                <p className="mini-val">{Math.round(result.moderate)} <span className="mini-unit">kcal</span></p>
              </div>

              {/* หนัก */}
              <div className="mini-card">
                <p className="mini-label">ออกกำลังหนัก</p>
                <p className="mini-val">{Math.round(result.active)} <span className="mini-unit">kcal</span></p>
              </div>

            </div>
          </div>
        )}
      </form>

    </div>
  );
}

export default BMR;
