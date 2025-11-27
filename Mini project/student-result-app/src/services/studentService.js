const API = "http://localhost:5000/students";

export const getStudents = () => fetch(API).then(r => r.json());

export const addStudent = (data) =>
  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

export const updateStudent = (id, data) =>
  fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

export const deleteStudent = (id) =>
  fetch(`${API}/${id}`, { method: "DELETE" });

export const getStudentById = (id) =>
  fetch(`${API}/${id}`).then(r => r.json());
