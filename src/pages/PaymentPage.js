import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCourses, getUserFromStorage, savePurchaseRequest, getPurchaseRequests } from "../utils/storage";

export default function PaymentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const courses = getCourses();
  const course = courses.find(c => c.id.toString() === id);
  const user = getUserFromStorage();

  if (!course) return <h2>Khóa học không tìm thấy!</h2>;
  if (!user) {
    alert("Bạn cần đăng nhập để mua khóa học!");
    navigate("/login");
    return null;
  }

  const handleConfirmPayment = () => {
    const requests = getPurchaseRequests();
    const already = requests.find(r => r.username === user && r.course.id === course.id);
    if (already) {
      alert("Bạn đã gửi yêu cầu khóa học này rồi!");
      navigate("/");
      return;
    }

    const request = {
      id: Date.now(),
      username: user,
      course,
      amount: course.price,
      status: "pending",
      createdAt: new Date().toISOString()
    };
    savePurchaseRequest(request);
    alert("Yêu cầu thanh toán đã gửi đến admin!");
    navigate("/");
  };

  return (
    <div style={{ maxWidth: 500, margin: "30px auto", padding: 20, background: "#fff", borderRadius: 10, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
      <h2>Thanh toán khóa học: {course.title}</h2>
      <p><b>Số tiền:</b> {course.price.toLocaleString()}đ</p>
      <p><b>Tài khoản ngân hàng:</b> 123456789 - Ngân hàng ABC</p>
      <p><b>QR code chuyển khoản:</b></p>
      <img src="https://via.placeholder.com/200?text=QR+Code" alt="QR code" />
      <button style={{ marginTop: 20, padding: "10px 16px", backgroundColor: "#2563eb", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" }} onClick={handleConfirmPayment}>
        Xác nhận đã thanh toán
      </button>
    </div>
  );
}


