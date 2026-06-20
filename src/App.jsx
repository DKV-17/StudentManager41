import StudentProvider from "./StudentContext";
import StudentManager from "./StudentManager";
import "./App.css";

function App() {
  return (
    <StudentProvider>
      <StudentManager />
    </StudentProvider>
  );
}

export default App;