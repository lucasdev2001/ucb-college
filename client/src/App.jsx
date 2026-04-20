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

  async function handleRegister(formData) {
    const fullName = formData.get("fullName");
    const studentId = formData.get("studentId");

    const headers = {
      "Content-Type": "application/json",
    };

    await fetch("/api/students", {
      method: "POST",
      headers,
      body: JSON.stringify({ fullName, studentId }),
    });

    const response = await fetch("/api/students");
    const json = await response.json();
    setStudents(json);
  }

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
                <tr>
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
        <form action={handleRegister} className="grid gap-3">
          <label htmlFor="fullName" className="label">
            Nome Completo
          </label>
          <input
            type="text"
            name="fullName"
            className="input input-primary w-full"
          />
          <label htmlFor="studentId" className="label">
            Matrícula
          </label>
          <input
            type="text"
            name="studentId"
            className="input input-primary w-full"
          />
          <button type="submit" className="btn btn-primary">
            Cadastrar
          </button>
        </form>
      </main>
    </>
  );
}

export default App;
