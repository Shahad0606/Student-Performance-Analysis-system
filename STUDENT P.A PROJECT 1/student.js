// Check student access
if (localStorage.getItem("role") !== "student") {
    window.location.href = "index.html";
}


// Get student data
const regNo = localStorage.getItem("regNo");
const students = JSON.parse(localStorage.getItem("students")) || [];

// Find the logged-in student
const student = students.find(s => s.regNo.toString() === regNo);


// If no student data found
if (!student) {
    alert("No data found for this Register Number!");
    window.location.href = "index.html";
}


// DOM Elements
const rName = document.getElementById("rName");
const rReg = document.getElementById("rReg");
const rTotal = document.getElementById("rTotal");
const rAvg = document.getElementById("rAvg");
const rGrade = document.getElementById("rGrade");
const rRemark = document.getElementById("rRemark");

const highestMark = document.getElementById("highestMark");
const lowestMark = document.getElementById("lowestMark");
const status = document.getElementById("status");

const logoutBtn = document.getElementById("logoutBtn");


// If student exists, show details
if (student) {

    const marks = student.marks;

    // Total and average
    const total = marks.reduce((a, b) => a + b, 0);
    const avg = total / marks.length;


    // Grade
    let grade = "";
    let remark = "";

    if (avg >= 90) {
        grade = "A+";
        remark = "Excellent Performance";
    }
    else if (avg >= 75) {
        grade = "B";
        remark = "Good Performance";
    }
    else if (avg >= 60) {
        grade = "C";
        remark = "Average Performance";
    }
    else {
        grade = "D";
        remark = "Needs Improvement";
    }


    // Display details
    rName.textContent = student.name;
    rReg.textContent = "Register Number: " + student.regNo;
    rTotal.textContent = total + " / " + (marks.length * 100);
    rAvg.textContent = avg.toFixed(2) + "%";
    rGrade.textContent = grade;
    rRemark.textContent = remark;


    // Additional Analytics
    highestMark.textContent = Math.max(...marks);
    lowestMark.textContent = Math.min(...marks);

    if (marks.every(mark => mark >= 40)) {
        status.textContent = "PASS";
    }
    else {
        status.textContent = "FAIL";
    }


    // Bar Chart
    new Chart(document.getElementById("barChart"), {
        type: "bar",
        data: {
            labels: [
                "Subject 1",
                "Subject 2",
                "Subject 3",
                "Subject 4",
                "Subject 5",
                "Subject 6"
            ],
            datasets: [{
                label: "Marks",
                data: marks,
                backgroundColor: [
                    "#7b1fa2",
                    "#ff6fb1",
                    "#4fc3f7",
                    "#ba68c8",
                    "#81d4fa",
                    "#ce93d8"
                ]
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });


    // Doughnut Chart
    new Chart(document.getElementById("doughnutChart"), {
        type: "doughnut",
        data: {
            labels: [
                "Average Percentage",
                "Remaining"
            ],
            datasets: [{
                data: [
                    avg,
                    100 - avg
                ],
                backgroundColor: [
                    "#ff6fb1",
                    "#e0e0e0"
                ]
            }]
        },
        options: {
            responsive: true
        }
    });

}


// Logout
logoutBtn.addEventListener("click", function () {

    localStorage.removeItem("role");
    localStorage.removeItem("regNo");

    window.location.href = "login.html";

});