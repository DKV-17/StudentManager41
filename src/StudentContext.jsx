import { createContext, useState } from "react";

export const StudentContext = createContext();

function StudentProvider({ children }) {
  const [students, setStudents] = useState([
    { id: 1, name: "Deepal", course: "React" },
    { id: 2, name: "Kavya", course: "JavaScript" },
    { id: 3, name: "Priya", course: "HTML CSS" },
  ]);

  const addStudent = (name, course) => {
    const newStudent = {
      id: Date.now(),
      name: name,
      course: course,
    };

    setStudents([...students, newStudent]);
  };

  const deleteStudent = (id) => {
    const updatedStudents = students.filter((student) => student.id !== id);
    setStudents(updatedStudents);
  };

  return (
    <StudentContext.Provider value={{ students, addStudent, deleteStudent }}>
      {children}
    </StudentContext.Provider>
  );
}

export default StudentProvider;