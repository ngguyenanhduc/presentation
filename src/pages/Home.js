import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getCourses,
  saveCourses,
  courses as hardCourses,
  getPurchaseRequests,
  getUserFromStorage
} from "../utils/storage";

export default function Home({ user }) {
  const [courses, setCourses] = useState([]);
  const [myCourses, setMyCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Nếu localStorage chưa có courses → lưu bộ hardcode mặc định
    if (!localStorage.getItem("courses")) {
      saveCourses(hardCourses);
    }

    // Load danh sách khóa học
    setCourses(getCourses());

    // Lấy user
    const u = user || getUserFromStorage();

    // Load khóa học đã mua
    if (u) {
      const requests = getPurchaseRequests();
      const purchased = requests
        .filter(r => r.username === u && r.status === "paid")
        .map(r => r.course.id);

      setMyCourses(purchased);
    }
  }, [user]);

  const handleBuy = (courseId) => {
    const u = user || getUserFromStorage();
    if (!u) {
      alert("Bạn cần đăng nhập để mua khóa học!");
      navigate("/login");
      return;
    }
    navigate(`/payment/${courseId}`);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Danh sách khóa học</h1>

      <div className="course-list">
        {courses.map(course => {
          const bought = myCourses.includes(course.id);
          return (
            <div key={course.id} className="course-card">
              <h3>{course.title}</h3>
              <p>{course.desc}</p>
              <p><b>Học phí:</b> {course.price.toLocaleString()} đ</p>

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
                <Link to={`/course/${course.id}`}>
                  <button>Xem chi tiết</button>
                </Link>

                {!bought ? (
                  <button onClick={() => handleBuy(course.id)}>Mua khóa học</button>
                ) : (
                  <span style={{ color: "green", fontWeight: "bold" }}>Đã mua</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}







