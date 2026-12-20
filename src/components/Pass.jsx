function Pass({ name, marks, grade }) {
    return (
        <>
            <h3>Student Name: {name}</h3>
            <p>Marks: {marks}</p>
            <p>Grade: {grade}</p>
            <h4 style={{ color: "green" }}>Status: Passed</h4>
        </>
    );
}

export default Pass;
