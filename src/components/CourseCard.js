import React from 'react';

export default function CourseCard({ course, onSelect }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: 8,
      padding: 16,
      margin: 10,
      backgroundColor: 'white'
    }}>
      <h3>{course.title}</h3>
      <p><b>Mức điểm:</b> {course.level}</p>
      <p><b>Giá:</b> {course.price} VNĐ</p>
      <button onClick={() => onSelect(course)}>Xem chi tiết</button>
    </div>
  );
}
