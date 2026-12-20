import Pass from "./Pass";
import Fail from "./Fail";

function Result() {
    const students = [
        { id: 1, name: "Ali", marks: 99 },
        { id: 2, name: "Ahmed", marks: 81 },
        { id: 3, name: "Hassan", marks: 72 },
        { id: 4, name: "Usman", marks: 63 },
        { id: 5, name: "Bilal", marks: 49 },
        { id: 6, name: "Hamza", marks: 25 },
    ];

    const { name, marks } = students;

    let grade;

    if (marks >= 90) {
        grade = "A+";
    } else if (marks >= 80) {
        grade = "A";
    } else if (marks >= 70) {
        grade = "B";
    } else if (marks >= 60) {
        grade = "C";
    } else if (marks >= 50) {
        grade = "D";
    } else if (marks >= 40) {
        grade = "E";
    } else {
        grade = "F";
    }

    return (
        <>
            <div>
                {marks >= 40 ? (
                    <Pass name={name} marks={marks} grade={grade} />
                ) : (
                    <Fail name={name} marks={marks} grade={grade} />
                )}
            </div>
            <hr />
        </>
    );
}

export default Result;
