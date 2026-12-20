import Result from "./components/Result";

function App() {
  const Students = [
    { id: 1, name: "Ali", marks: 99 },
    { id: 2, name: "Ahmed", marks: 81 },
    { id: 3, name: "Hassan", marks: 72 },
    { id: 4, name: "Usman", marks: 63 },
    { id: 5, name: "Bilal", marks: 49 },
    { id: 6, name: "Hamza", marks: 25 },
  ];

  return (
    <div>
      <h1>Students Results</h1>

      {Students.map((student) => (
        <Result key={student.id} student={student} />
      ))}
    </div>
  );
}

export default App;
