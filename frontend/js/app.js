
const STUDENT_API = 'http://localhost:3000/api/students';
const COURSE_API = 'http://localhost:3000/api/courses';


let studentsCache = [];
let coursesCache = [];


function showMsg(text, type = "success") {
    const msg = document.getElementById("msg");

    msg.innerHTML = `
        <div class="alert alert-${type}">
            ${text}
        </div>
    `;

    setTimeout(() => {
        msg.innerHTML = "";
    }, 2000);
}


async function loadStudents() {

    try {

        const data = await (await fetch(STUDENT_API)).json();

        studentsCache = data;
        renderTopStudents(data);

        document.getElementById('studentCount').innerText = data.length;
        document.getElementById('reportStudents').innerText = data.length;

        renderStudents(data);

    } catch {
        showMsg("Failed to load students", "danger");
    }
}


function renderStudents(data) {

    if (data.length === 0) {
        document.getElementById('students').innerHTML = `
            <tr>
                <td colspan="3">No students found</td>
            </tr>
        `;
        return;
    }

    document.getElementById('students').innerHTML =
        data.map(s => `
            <tr>
                <td>${s.name}</td>
                <td>${s.email}</td>
                <td>
                    <button class="btn btn-warning btn-sm"
                        onclick="editStudent(${s.id})">
                        Edit
                    </button>

                    <button class="btn btn-danger btn-sm"
                        onclick="deleteStudent(${s.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `).join('');
}

function renderTopStudents(data) {

    const top5 = data.slice(0, 5);

    document.getElementById('topStudents').innerHTML =
        top5.map(student =>
            `<li>${student.name}</li>`
        ).join('');
}
async function addStudent() {

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!name || !email) {
        showMsg("Name and Email are required", "danger");
        return;
    }

    if (!email.includes('@')) {
        showMsg("Please enter a valid email address", "danger");
        return;
    }

    await fetch(STUDENT_API, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ name, email })
    });

    document.getElementById('name').value = "";
    document.getElementById('email').value = "";

    showMsg("Student added successfully");

    loadStudents();
}


async function deleteStudent(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    await fetch(`${STUDENT_API}/${id}`, {
        method: 'DELETE'
    });

    showMsg("Student deleted", "warning");

    loadStudents();
}


async function editStudent(id) {

    const student = studentsCache.find(s => s.id === id);

    const newName = prompt(
        "Enter new name",
        student.name
    );

    if (!newName) return;

    const newEmail = prompt(
        "Enter new email",
        student.email
    );

    if (!newEmail) return;

    await fetch(`${STUDENT_API}/${id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            name: newName,
            email: newEmail
        })
    });

    showMsg("Student updated");

    loadStudents();
}


document.getElementById("search").addEventListener("input", (e) => {

    const q = e.target.value.toLowerCase();

    const filtered = studentsCache.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q)
    );

    renderStudents(filtered);
});


function sortAZ() {

    const sorted = [...studentsCache].sort((a, b) =>
        a.name.localeCompare(b.name)
    );

    renderStudents(sorted);
}

function sortZA() {

    const sorted = [...studentsCache].sort((a, b) =>
        b.name.localeCompare(a.name)
    );

    renderStudents(sorted);
}


async function loadCourses() {

    try {

        const data = await (await fetch(COURSE_API)).json();

        coursesCache = data;

        document.getElementById('courseCount').innerText = data.length;
        document.getElementById('reportCourses').innerText = data.length;

        renderCourses(data);

    } catch {
        showMsg("Failed to load courses", "danger");
    }
}


function renderCourses(data) {

    if (data.length === 0) {
        document.getElementById('courses').innerHTML = `
            <tr>
                <td colspan="2">No courses found</td>
            </tr>
        `;
        return;
    }

    document.getElementById('courses').innerHTML =
        data.map(c => `
            <tr>
                <td>${c.name}</td>
                <td>
                    <button class="btn btn-warning btn-sm"
                        onclick="editCourse(${c.id})">
                        Edit
                    </button>

                    <button class="btn btn-danger btn-sm"
                        onclick="deleteCourse(${c.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `).join('');
}



async function addCourse() {

    const name = document.getElementById('courseName').value.trim();

    if (!name) {
        showMsg("Course name is required", "danger");
        return;
    }

    await fetch(COURSE_API, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ name })
    });

    document.getElementById('courseName').value = "";

    showMsg("Course added successfully");

    loadCourses();
}

async function editCourse(id) {

    const course = coursesCache.find(c => c.id === id);

    const newName = prompt(
        "Enter new course name",
        course.name
    );

    if (!newName) return;

    await fetch(`${COURSE_API}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: newName
        })
    });

    showMsg("Course updated");

    loadCourses();
}


async function deleteCourse(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this course?"
    );

    if (!confirmed) return;

    await fetch(`${COURSE_API}/${id}`, {
        method: 'DELETE'
    });

    showMsg("Course deleted", "warning");

    loadCourses();
}


loadStudents();
loadCourses();
/* ================= VUE JS ================= */

const { createApp } = Vue;

createApp({
    data() {
        return {
            projectName: "Student Management System"
        };
    }
}).mount("#app");