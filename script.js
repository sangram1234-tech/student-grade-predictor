const gradeForm = document.getElementById("gradeForm");
const studentNameInput = document.getElementById("studentName");
const subjectsList = document.getElementById("subjectsList");
const addSubjectBtn = document.getElementById("addSubjectBtn");
const resetBtn = document.getElementById("resetBtn");

const reportName = document.getElementById("reportName");
const totalMarks = document.getElementById("totalMarks");
const maximumMarks = document.getElementById("maximumMarks");
const averageMarks = document.getElementById("averageMarks");
const gradeValue = document.getElementById("gradeValue");
const subjectReport = document.getElementById("subjectReport");
const MAX_MARKS_PER_SUBJECT = 100;

function createSubjectRow(subject = "", marks = "") {
    const row = document.createElement("div");
    row.className = "subject-row";

    const subjectInput = document.createElement("input");
    subjectInput.type = "text";
    subjectInput.className = "subject-name";
    subjectInput.placeholder = "Subject name";
    subjectInput.value = subject;
    subjectInput.required = true;

    const marksInput = document.createElement("input");
    marksInput.type = "number";
    marksInput.className = "subject-marks";
    marksInput.placeholder = "Marks";
    marksInput.min = "0";
    marksInput.max = String(MAX_MARKS_PER_SUBJECT);
    marksInput.value = marks;
    marksInput.required = true;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-btn";
    removeButton.title = "Remove subject";
    removeButton.innerHTML = "&times;";

    row.appendChild(subjectInput);
    row.appendChild(marksInput);
    row.appendChild(removeButton);

    removeButton.addEventListener("click", function () {
        if (subjectsList.children.length > 1) {
            row.remove();
        } else {
            alert("At least one subject is required.");
        }
    });

    subjectsList.appendChild(row);
}

function calculateTotal(marks) {
    return marks.reduce(function (total, mark) {
        return total + mark;
    }, 0);
}

function calculateMaximumMarks(subjectCount) {
    return subjectCount * MAX_MARKS_PER_SUBJECT;
}

function calculateAverage(total, maximumTotal) {
    return (total / maximumTotal) * 100;
}

function assignGrade(average) {
    if (average >= 90) {
        return "A";
    } else if (average >= 80) {
        return "B";
    } else if (average >= 70) {
        return "C";
    } else if (average >= 60) {
        return "D";
    } else {
        return "F";
    }
}

function displayReport(name, subjects, marks) {
    const total = calculateTotal(marks);
    const maximumTotal = calculateMaximumMarks(marks.length);
    const average = calculateAverage(total, maximumTotal);
    const grade = assignGrade(average);

    reportName.textContent = name;
    totalMarks.textContent = total.toFixed(1);
    maximumMarks.textContent = maximumTotal.toFixed(1);
    averageMarks.textContent = average.toFixed(1);
    gradeValue.textContent = grade;

    subjectReport.innerHTML = "";

    subjects.forEach(function (subject, index) {
        const item = document.createElement("li");
        item.textContent = `${subject}: ${marks[index]}`;
        subjectReport.appendChild(item);
    });
}

function resetReport() {
    reportName.textContent = "Your result will appear here";
    totalMarks.textContent = "0";
    maximumMarks.textContent = "0";
    averageMarks.textContent = "0.0";
    gradeValue.textContent = "-";
    subjectReport.innerHTML = "<li>Add subjects and marks to generate a report.</li>";
}

gradeForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = studentNameInput.value.trim();
    const subjectInputs = document.querySelectorAll(".subject-name");
    const markInputs = document.querySelectorAll(".subject-marks");
    const subjects = [];
    const marks = [];

    for (let i = 0; i < subjectInputs.length; i++) {
        const subject = subjectInputs[i].value.trim();
        const mark = Number(markInputs[i].value);

        if (subject === "") {
            alert("Please enter every subject name.");
            return;
        }

        if (markInputs[i].value === "" || mark < 0 || mark > MAX_MARKS_PER_SUBJECT) {
            alert(`Please enter marks between 0 and ${MAX_MARKS_PER_SUBJECT}.`);
            return;
        }

        subjects.push(subject);
        marks.push(mark);
    }

    displayReport(name, subjects, marks);
});

addSubjectBtn.addEventListener("click", function () {
    createSubjectRow();
});

resetBtn.addEventListener("click", function () {
    gradeForm.reset();
    subjectsList.innerHTML = "";
    createSubjectRow("Math", "");
    createSubjectRow("Science", "");
    createSubjectRow("English", "");
    resetReport();
});

createSubjectRow("Math", "");
createSubjectRow("Science", "");
createSubjectRow("English", "");
