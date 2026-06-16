// Check whether the user is a teacher
if (localStorage.getItem("role") !== "teacher") {
    window.location.href = "index.html";
}


// Get Save button
const saveBtn = document.getElementById("saveBtn");

// Save student marks
saveBtn.addEventListener("click", function () {

    const name = document.getElementById("studentName").value.trim();
    const regNo = document.getElementById("regNo").value.trim();

    const marks = [
        Number(document.getElementById("sub1").value),
        Number(document.getElementById("sub2").value),
        Number(document.getElementById("sub3").value),
        Number(document.getElementById("sub4").value),
        Number(document.getElementById("sub5").value),
        Number(document.getElementById("sub6").value)
    ];

    // Validation
    if (name === "" || regNo === "" || marks.some(isNaN)) {
        alert("Please fill all fields correctly!");
        return;
    }

    // Get existing students
    let students = JSON.parse(localStorage.getItem("students")) || [];

    // Check duplicate register number
    let exists = students.find(student => 
        student.regNo.toString() === regNo
    );

    if (exists) {
        alert("Register Number already exists!");
        return;
    }

    // Save student data
    students.push({
        name: name,
        regNo: regNo,
        marks: marks
    });

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    alert("Student marks saved successfully!");

    // Clear all input fields
    document.getElementById("studentName").value = "";
    document.getElementById("regNo").value = "";

    for (let i = 1; i <= 6; i++) {
        document.getElementById("sub" + i).value = "";
    }

});


// Logout
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function () {

    localStorage.removeItem("role");

    window.location.href = "login.html";

});