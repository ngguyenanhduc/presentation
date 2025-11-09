import React, { useState, useEffect } from "react";
import {
  getCourses,
  saveCourses,
  getPurchaseRequests,
  savePurchaseRequests
} from "../utils/storage";

export default function Admin() {
  const [courses, setCourses] = useState([]);
  const [requests, setRequests] = useState([]);
  const [editingCourse, setEditingCourse] = useState(null);
  const [form, setForm] = useState({
    title: "",
    desc: "",
    price: 0,
    schedule: "",
    zoomLink: ""
  });

  // Load dữ liệu
  useEffect(() => {
    setCourses(getCourses());
    setRequests(getPurchaseRequests());
  }, []);

  // Thêm hoặc cập nhật khóa học
  const handleSaveCourse = () => {
    if (!form.title) return alert("Tên khóa học không được để trống");

    let updated = [];
    if (editingCourse) {
      // Cập nhật
      updated = courses.map(c =>
        c.id === editingCourse.id ? { ...c, ...form } : c
      );
    } else {
      // Thêm mới
      const newCourse = {
        id: Date.now(),
        ...form
      };
      updated = [...courses, newCourse];
    }
    setCourses(updated);
    saveCourses(updated);
    setEditingCourse(null);
    setForm({ title: "", desc: "", price: 0, schedule: "", zoomLink: "" });
  };

  // Sửa khóa học
  const handleEditCourse = (c) => {
    setEditingCourse(c);
    setForm({
      title: c.title,
      desc: c.desc,
      price: c.price,
      schedule: c.schedule,
      zoomLink: c.zoomLink
    });
  };

  // Xóa khóa học
  const handleDeleteCourse = (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa khóa học này?")) return;
    const updated = courses.filter(c => c.id !== id);
    setCourses(updated);
    saveCourses(updated);
  };

  // Xác nhận thanh toán đơn
  const handleApprove = (id) => {
    const updated = requests.map(r =>
      r.id === id ? { ...r, status: "paid" } : r
    );
    setRequests(updated);
    savePurchaseRequests(updated);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Quản lý khóa học</h2>

      <div
        style={{
          background: "#f0f0f0",
          padding: 15,
          marginBottom: 30,
          borderRadius: 6
        }}
      >
        <h3>{editingCourse ? "Sửa khóa học" : "Thêm khóa học"}</h3>
        <input
          type="text"
          placeholder="Tên khóa học"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          style={{ width: "100%", marginBottom: 5, padding: 5 }}
        />
        <input
          type="text"
          placeholder="Mô tả"
          value={form.desc}
          onChange={e => setForm({ ...form, desc: e.target.value })}
          style={{ width: "100%", marginBottom: 5, padding: 5 }}
        />
        <input
          type="number"
          placeholder="Học phí"
          value={form.price}
          onChange={e => setForm({ ...form, price: parseInt(e.target.value) })}
          style={{ width: "100%", marginBottom: 5, padding: 5 }}
        />
        <input
          type="text"
          placeholder="Lịch học"
          value={form.schedule}
          onChange={e => setForm({ ...form, schedule: e.target.value })}
          style={{ width: "100%", marginBottom: 5, padding: 5 }}
        />
        <input
          type="text"
          placeholder="Zoom link"
          value={form.zoomLink}
          onChange={e => setForm({ ...form, zoomLink: e.target.value })}
          style={{ width: "100%", marginBottom: 5, padding: 5 }}
        />
        <button
          onClick={handleSaveCourse}
          style={{
            padding: "8px 15px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 5,
            cursor: "pointer"
          }}
        >
          {editingCourse ? "Cập nhật" : "Thêm mới"}
        </button>
      </div>

      <h3>Danh sách khóa học</h3>
      {courses.length === 0 ? <p>Chưa có khóa học nào</p> : (
        <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse", marginBottom: 30 }}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Desc</th>
              <th>Price</th>
              <th>Schedule</th>
              <th>Zoom</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map(c => (
              <tr key={c.id}>
                <td>{c.title}</td>
                <td>{c.desc}</td>
                <td>{c.price.toLocaleString()} đ</td>
                <td>{c.schedule}</td>
                <td>
                  <a href={c.zoomLink} target="_blank" rel="noopener noreferrer">Link</a>
                </td>
                <td>
                  <button onClick={() => handleEditCourse(c)}>Sửa</button>{" "}
                  <button onClick={() => handleDeleteCourse(c.id)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2>Quản lý đơn thanh toán</h2>
      {requests.length === 0 ? <p>Chưa có đơn nào</p> : (
        <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Tên học viên</th>
              <th>Khóa học</th>
              <th>Số tiền</th>
              <th>Trạng thái</th>
              <th>Thời gian</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {requests.map(r => (
              <tr key={r.id || r.createdAt}>
                <td>{r.username}</td>
                <td>{r.course?.title || "Không xác định"}</td>
                <td>{r.amount ? r.amount.toLocaleString() + " đ" : "Chưa có"}</td>
                <td>{r.status}</td>
                <td>{r.createdAt ? new Date(r.createdAt).toLocaleString() : "Không xác định"}</td>
                <td>
                  {r.status === "pending" && (
                    <button
                      onClick={() => handleApprove(r.id)}
                      style={{
                        padding: "6px 12px",
                        backgroundColor: "#2563eb",
                        color: "#fff",
                        border: "none",
                        borderRadius: 5,
                        cursor: "pointer"
                      }}
                    >
                      Xác nhận
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}





