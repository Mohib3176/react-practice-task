import { useState, useEffect } from "react";

function Student({ name, course }) {
  return (
    <li>
      {name} - {course}
    </li>
  );
}

function App() {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  const students = [
    { id: 1, name: "Ali", course: "React" },
    { id: 2, name: "Ahmed", course: "JavaScript" },
    { id: 3, name: "Sara", course: "Python" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Practice Task</h1>

      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)}>Increase</button>

      <button onClick={() => setShow(!show)}>
        Toggle Students
      </button>

      {show ? (
        <ul>
          {students.map((student) => (
            <Student
              key={student.id}
              name={student.name}
              course={student.course}
            />
          ))}
        </ul>
      ) : (
        <p>Students Hidden</p>
      )}
    </div>
  );
}

export default App;