function Fail({ name, marks, grade }) {
    return (
        <>
            <h3>Student Name: {name}</h3>
            <p>Marks: {marks}</p>
            <p>Grade: {grade}</p>
            <h4 style={{ color: "red" }}>Status: Failed</h4>
        </>
    );
}

export default Fail;
