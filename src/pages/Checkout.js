// src/pages/Checkout.js
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  getPurchaseRequests,
  savePurchaseRequests,
} from "../utils/storage";

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const course = location.state?.course;
  const buyer = location.state?.buyer;

  const [paid, setPaid] = useState(false);
  const [schedule, setSchedule] = useState(null);

  // Fake QR Image
  const QR_IMAGE =
    "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=ThanhToanKhoaHoc";

  const RECEIVER = {
    bank: "Vietcombank",
    name: "CTY DAO TAO IELTS ABC",
    number: "0123456789",
  };

  // Tạo lịch học sau khi thanh toán
  const createSchedule = () => ({
    roomId: "IELTS-" + Math.floor(Math.random() * 90000 + 10000),
    password: Math.floor(Math.random() * 900000 + 100000),
    teacher: "Mr. John Smith",
    time: "Thứ 2 - 4 - 6 | 19:00 - 21:00",
  });

  const handlePayment = () => {
    setPaid(true);

    const newSchedule = createSchedule();
    setSchedule(newSchedule);

    // Lưu vào localStorage như 1 đơn đã thanh toán
    const allRequests = getPurchaseRequests();
    allRequests.push({
      id: Date.now(),
      course,
      buyer,
      status: "Đã thanh toán",
      schedule: newSchedule,
    });

    savePurchaseRequests(allRequests);
  };

  if (!course || !buyer) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Không có thông tin thanh toán</h2>
        <button onClick={() => navigate("/")}>Quay lại Home</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, maxWidth: 600, margin: "0 auto" }}>
      <h2>Thanh toán khóa học: {course.title}</h2>
      <p>Giá: <b>{course.price} VNĐ</b></p>
      <hr />

      {!paid ? (
        <>
          <h3>Thông tin chuyển khoản</h3>
          <p><b>Ngân hàng:</b> {RECEIVER.bank}</p>
          <p><b>Chủ tài khoản:</b> {RECEIVER.name}</p>
          <p><b>Số tài khoản:</b> {RECEIVER.number}</p>
          <p><b>Nội dung:</b> Thanh toán khóa {course.title} - {buyer.name}</p>

          <div style={{ marginTop: 20, textAlign: "center" }}>
            <img
              src={QR_IMAGE}
              alt="QR Thanh Toán"
              style={{ width: 250, height: 250, borderRadius: 10 }}
            />
          </div>

          <button
            onClick={handlePayment}
            style={{
              marginTop: 20,
              padding: "10px 20px",
              background: "green",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            Tôi đã thanh toán
          </button>
        </>
      ) : (
        <>
          <h3>🎉 Thanh toán thành công!</h3>
          <p>Bạn đã đăng ký thành công khóa học: <b>{course.title}</b></p>

          <div style={{ marginTop: 20, background: "#f3f3f3", padding: 20, borderRadius: 8 }}>
            <h4>Lịch học của bạn</h4>
            <p><b>ID phòng học:</b> {schedule.roomId}</p>
            <p><b>Mật khẩu:</b> {schedule.password}</p>
            <p><b>Giáo viên:</b> {schedule.teacher}</p>
            <p><b>Thời gian:</b> {schedule.time}</p>
          </div>

          <button
            onClick={() => navigate("/")}
            style={{
              marginTop: 20,
              padding: "10px 20px",
              background: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            Về trang chủ
          </button>
        </>
      )}
    </div>
  );
}
