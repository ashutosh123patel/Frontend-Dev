import { useState } from "react";
import StudentList from "./components/StudentList.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentDetails from "./components/StudentDetails.jsx";

import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  getStudentById
} from "./services/studentService";

export default function App() {
  const [students, setStudents] = useState([]);
  const [mode, setMode] = useState("list");
  const [selected, setSelected] = useState(null);

  const loadData = () => {
    getStudents().then((data) => setStudents(data));
  };

  const addNew = () => {
    setMode("add");
    setSelected(null);
  };

  const saveNew = (data) => {
    addStudent(data).then(() => {
      alert("Student Added");
      setMode("list");
    });
  };

  const editStudent = (s) => {
    setSelected(s);
    setMode("edit");
  };

  const saveEdit = (data) => {
    updateStudent(selected?.id, data).then(() => {
      alert("Updated Successfully");
      setMode("list");
    });
  };

  const viewStudent = (id) => {
    getStudentById(id).then((data) => {
      setSelected(data);
      setMode("details");
    });
  };

  const deleteStud = (id) => {
    deleteStudent(id).then(() => {
      alert("Deleted");
      loadData();
    });
  };

  return (
    <div>
      <h1>Student Result Management System</h1>

      {mode === "list" && (
        <StudentList
          students={students}
          onLoad={loadData}
          onAdd={addNew}
          onEdit={editStudent}
          onDelete={deleteStud}
          onView={viewStudent}
        />
      )}

      {mode === "add" && (
        <StudentForm
          onSubmit={saveNew}
          onCancel={() => setMode("list")}
        />
      )}

      {mode === "edit" && (
        <StudentForm
          initialData={selected}
          onSubmit={saveEdit}
          onCancel={() => setMode("list")}
        />
      )}

      {mode === "details" && (
        <StudentDetails
          student={selected}
          onBack={() => setMode("list")}
        />
      )}
    </div>
  );
}
