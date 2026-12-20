import Result from "./components/Result";

function App() {
    
    return (
        <div>
            <h1>Students Results</h1>

            {students.map((student) => (
                <Result key={student.id} student={student} />
            ))}
        </div>
    );
}

export default App;
