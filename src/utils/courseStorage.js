

const KEY = "courses";

export function getCourses() {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}

export function saveCourses(courses) {
  localStorage.setItem(KEY, JSON.stringify(courses));
}
