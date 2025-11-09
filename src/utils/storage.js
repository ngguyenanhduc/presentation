// ---------------------------
// 👤 Quản lý người dùng
// ---------------------------
export function getUserFromStorage() {
  try {
    return JSON.parse(localStorage.getItem("user")) || null;
  } catch (e) {
    return null;
  }
}

export function saveUserToStorage(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

export function removeUserFromStorage() {
  localStorage.removeItem("user");
}

// ---------------------------
// 🎓 Danh sách khóa học (hardcode luôn ở đây)
// ---------------------------
export const courses = [
  {
    id: 1,
    title: "Foundation",
    desc: "Khóa học từ 0 – 3.0 IELTS",
    target: "Học viên mới bắt đầu",
    price: 2000000,
    schedule: "Thứ 2 & Thứ 4",
    zoomLink: "https://zoom.us/foundation",
    objectives: ["Xây nền tảng ngữ pháp", "Phát triển từ vựng cơ bản", "Làm quen 4 kỹ năng"],
    outcomes: ["Giao tiếp cơ bản", "Hiểu và sử dụng câu đơn giản", "Sẵn sàng học Freshman"]
  },
  {
    id: 2,
    title: "Freshman",
    desc: "Khóa học từ 3.0 – 5.0 IELTS",
    target: "Học viên đã có nền tảng",
    price: 2500000,
    schedule: "Thứ 3 & Thứ 5",
    zoomLink: "https://zoom.us/freshman",
    objectives: ["Mở rộng vốn từ", "Cải thiện nghe – nói", "Làm quen dạng bài IELTS cơ bản"],
    outcomes: ["Viết đoạn văn ngắn", "Hiểu ý chính bài nghe/đọc", "Đạt trình độ IELTS 5.0"]
  },
  {
    id: 3,
    title: "Junior",
    desc: "Khóa học từ 5.0 – 6.5 IELTS",
    target: "Học viên có nền tảng vững",
    price: 3000000,
    schedule: "Thứ 2, 4, 6",
    zoomLink: "https://zoom.us/junior",
    objectives: ["Tư duy phản biện", "Viết luận, thuyết trình", "Nâng cao nghe – nói học thuật"],
    outcomes: ["Viết bài luận 250 từ chuẩn IELTS", "Giao tiếp, tranh luận tự tin", "Đạt IELTS 6.0 – 6.5"]
  },
  {
    id: 4,
    title: "Senior",
    desc: "Khóa học từ 6.5 – 7.5 IELTS",
    target: "Học viên muốn hoàn thiện kỹ năng cao",
    price: 3500000,
    schedule: "Thứ 3, 5, 7",
    zoomLink: "https://zoom.us/senior",
    objectives: ["Kỹ năng học thuật nâng cao", "Viết luận & phân tích sâu", "Giao tiếp chuyên nghiệp"],
    outcomes: ["Viết & nói chủ đề phức tạp", "Đạt năng lực IELTS 7.0 – 7.5", "Sẵn sàng học Advanced"]
  },
  {
    id: 5,
    title: "Advanced",
    desc: "Khóa học từ 7.5 trở lên",
    target: "Học viên trình độ cao, hướng đến bản ngữ hóa",
    price: 4000000,
    schedule: "Thứ 2 – Thứ 6",
    zoomLink: "https://zoom.us/advanced",
    objectives: ["Diễn đạt tinh tế, học thuật", "IELTS 8.0+", "Kỹ năng trình bày, thuyết phục"],
    outcomes: ["Sử dụng tiếng Anh như người bản xứ", "Tự tin môi trường học thuật/ công việc cao cấp"]
  }
];

// Lấy danh sách khóa học
export function getCourses() {
  try {
    return JSON.parse(localStorage.getItem("courses")) || courses;
  } catch (e) {
    return courses;
  }
}

// Lưu danh sách khóa học vào localStorage
export function saveCourses(list) {
  localStorage.setItem("courses", JSON.stringify(list));
}

// ---------------------------
// 🧾 Yêu cầu mua khóa học
// ---------------------------
export function getPurchaseRequests() {
  try {
    return JSON.parse(localStorage.getItem("purchaseRequests")) || [];
  } catch (e) {
    return [];
  }
}

export function savePurchaseRequests(list) {
  localStorage.setItem("purchaseRequests", JSON.stringify(list));
}

// Thêm 1 yêu cầu mua mới
export function savePurchaseRequest(request) {
  const requests = getPurchaseRequests();
  requests.push(request);
  savePurchaseRequests(requests);
}


