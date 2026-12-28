
let students = [];
let editIndex = null;

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const totalStudents = document.getElementById("totalStudents");
const search = document.getElementById("search");
const submitBtn = document.getElementById("submitBtn");

studentForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value,
        phone: document.getElementById("phone").value
    };

    if (editIndex === null) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = null;
        submitBtn.textContent = "Add Student";
    }

    studentForm.reset();
    displayStudents();
});

function displayStudents(data = students) {

    studentList.innerHTML = "";

    data.forEach(function (student) {

        const index = students.indexOf(student);

        studentList.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.course}</td>
                <td>${student.phone}</td>

                <td>
                    <button class="edit-btn"
                        onclick="editStudent(${index})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });

    totalStudents.textContent = students.length;
}

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
}

function editStudent(index) {

    const student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("course").value = student.course;
    document.getElementById("phone").value = student.phone;

    editIndex = index;

    submitBtn.textContent = "Update Student";
}

search.addEventListener("input", function () {

    const value = search.value.toLowerCase();

    const filteredStudents = students.filter(function (student) {

        return (
            student.name.toLowerCase().includes(value) ||
            student.email.toLowerCase().includes(value) ||
            student.course.toLowerCase().includes(value)
        );

    });

    displayStudents(filteredStudents);
});
