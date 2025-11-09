import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCourses, getUserFromStorage } from "../utils/storage";

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const courses = getCourses();
  const course = courses.find(c => c.id === parseInt(id));
  const user = getUserFromStorage();

  if (!course) return <h2>Khóa học không tìm thấy!</h2>;

  const handleBuy = () => {
    if (!user) {
      alert("Bạn cần đăng nhập để mua khóa học!");
      navigate("/login");
      return;
    }
    navigate(`/payment/${course.id}`); // chuyển sang trang thanh toán
  };

  return (
    <div className="course-detail">
      <h1>{course.title}</h1>
      <p><b>Mô tả:</b> {course.desc}</p>
      <p><b>Đối tượng:</b> {course.target}</p>
      <p><b>Học phí:</b> {course.price.toLocaleString()}đ</p>
      <p><b>Lịch học:</b> {course.schedule}</p>
      <p><b>Link học online:</b> <a href={course.zoomLink} target="_blank" rel="noopener noreferrer">{course.zoomLink}</a></p>

      <h3>Mục tiêu khóa học:</h3>
      <ul>
        {course.objectives.map((obj, idx) => <li key={idx}>{obj}</li>)}
      </ul>

      <h3>Kết quả sau khóa học:</h3>
      <ul>
        {course.outcomes.map((out, idx) => <li key={idx}>{out}</li>)}
      </ul>

      <button className="btn-primary" onClick={handleBuy}>Mua khóa học</button>
    </div>
  );
}


