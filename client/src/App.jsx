import logo from "./assets/logo.svg";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("/api/students")
      .then((response) => response.json())
      .then(setStudents);
  }, []);

  return (
    <>
      <nav class="navbar bg-primary shadow-sm" data-theme="corporate">
        <a class="link hover:link-primary text-xl text-white">
          Universidade Católica
        </a>
      </nav>
      <main
        className="grid justify-center p-3 mx-auto text-center"
        data-theme="corporate"
      >
        <div className="overflow-x-auto">
          <img src={logo} className="max-w-xs rounded-xl self-center" />
          <table className="table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Matrícula</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td>
                    <button
                      className="btn btn-circle me-3 btn-primary"
                      data-theme="corporate"
                    >
                      <i class="fa-solid fa-user-graduate"></i>
                    </button>
                    {student.fullName}
                  </td>
                  <td>{student.studentId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}

export default App;
