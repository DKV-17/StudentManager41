import { useContext, useState } from "react";
import { StudentContext } from "./StudentContext";

function StudentManager() {
  const { students, addStudent, deleteStudent } = useContext(StudentContext);

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [search, setSearch] = useState("");

  const handleAddStudent = () => {
    if (name === "" || course === "") {
      alert("Please enter student name and course");
      return;
    }

    addStudent(name, course);

    setName("");
    setCourse("");
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Student Manager</h1>

      <div className="form-box">
        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />

        <button onClick={handleAddStudent}>Add Student</button>
      </div>

      <input
        className="search-box"
        type="text"
        placeholder="Search student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="student-list">
        {filteredStudents.map((student) => (
          <div className="student-card" key={student.id}>
            <h3>{student.name}</h3>
            <p>Course: {student.course}</p>

            <button onClick={() => deleteStudent(student.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentManager;