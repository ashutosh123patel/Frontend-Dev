import { useState } from "react";

export default function StudentForm({ onSubmit, initialData, onCancel }) {
  const [name, setName] = useState(initialData?.name || "");
  const [section, setSection] = useState(initialData?.section || "");
  const [marks, setMarks] = useState(initialData?.marks || "");
  const [grade, setGrade] = useState(initialData?.grade || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, section, marks, grade });
  };

  return (
    <div>
      <h2>{initialData ? "Edit Student" : "Add Student"}</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Section" value={section} onChange={e => setSection(e.target.value)} />
        <input placeholder="Marks" value={marks} onChange={e => setMarks(e.target.value)} />
        <input placeholder="Grade" value={grade} onChange={e => setGrade(e.target.value)} />

        <button type="submit">Save</button>
        <button onClick={onCancel} type="button">Cancel</button>
      </form>
    </div>
  );
}
