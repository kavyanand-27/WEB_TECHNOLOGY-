// User-defined function to calculate the student's result
function calculateGrade() {
    // Array stores marks of five subjects
    let marks = [];
    // Read five subject marks using iteration
    for (let i = 1; i <= 5; i++) {
        let mark = Number(
            document.getElementById("mark" + i).value
        );
        marks.push(mark);
    }
    // Variable to store total marks
    let total = 0;
    // Add all marks using a for loop
    for (let i = 0; i < marks.length; i++) {

        total = total + marks[i];
    }
    // Calculate average
    let average = total / 5;
    // Variable for grade
    let grade;
    // Selection statement for grade calculation
    if (average >= 90) {
        grade = "A+";
    } else if (average >= 80) {
        grade = "A";
    } else if (average >= 70) {
        grade = "B";
    } else if (average >= 60) {
        grade = "C";
    } else if (average >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }
    // Determine pass/fail status
    let status;
    if (average >= 50) {
        status = "PASS";
    } else {
        status = "FAIL";
    }
    // Display the calculated result
    document.getElementById("result").innerHTML =
        "<strong>Total:</strong> " + total + " / 500<br>" +
        "<strong>Average:</strong> " + average.toFixed(2) + "<br>" +
        "<strong>Grade:</strong> " + grade + "<br>" +
        "<strong>Status:</strong> " + status;
}
// Handle form submission
document.getElementById("gradeForm").addEventListener(
    "submit",
    function(event) {
        // Prevent page refresh
        event.preventDefault();
        // Call the user-defined function
        calculateGrade();
    }
);