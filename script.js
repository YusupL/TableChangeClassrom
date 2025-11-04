const classroomDiv = document.getElementById("classroom");
const addStudentBtn = document.getElementById("addStudentBtn");
const addTableBtn = document.getElementById("addTableBtn");
const dltTableBtn = document.getElementById("dltTableBtn");
const addHolidayBtn = document.getElementById("addHolidayBtn");
const calendarDiv = document.getElementById("calendar");
const studentList = document.getElementById("student-list");
const dltHolidayBtn = document.getElementById("dltHolidayBtn");

let students = [];
let tables = 10;
let holidays = ["01-01"];
let selectedStudent = null;

// --- Web Storage Functions ---
function saveData() {
  localStorage.setItem("students", JSON.stringify(students));
  localStorage.setItem("holidays", JSON.stringify(holidays));
  localStorage.setItem("tables", tables);
  localStorage.setItem("lastActiveDate", new Date().toDateString());
}

function loadData() {
  const storedStudents = localStorage.getItem("students");
  const storedHolidays = localStorage.getItem("holidays");
  const storedTables = localStorage.getItem("tables");

  if (storedStudents) {
    students = JSON.parse(storedStudents);
  }
  if (storedHolidays) {
    holidays = JSON.parse(storedHolidays);
  }
  if (storedTables) {
    tables = parseInt(storedTables, 10);
  }
}

function getInitialData() {
  return [
    { name: "Alice", gender: "female", image: "female.png" },
    { name: "Bob", gender: "male", image: "male.png" },
    { name: "Charlie", gender: "male", image: "male.png" },
    { name: "Diana", gender: "female", image: "female.png" },
    { name: "Ethan", gender: "male", image: "male.png" },
    { name: "Fiona", gender: "female", image: "female.png" },
    { name: "George", gender: "male", image: "male.png" },
    { name: "Hannah", gender: "female", image: "female.png" },
    { name: "Isaac", gender: "male", image: "male.png" },
    { name: "Jasmine", gender: "female", image: "female.png" },
    { name: "Kevin", gender: "male", image: "male.png" },
    { name: "Laura", gender: "female", image: "female.png" },
    { name: "Michael", gender: "male", image: "male.png" },
    { name: "Nora", gender: "female", image: "female.png" },
    { name: "Oliver", gender: "male", image: "male.png" },
    { name: "Penny", gender: "female", image: "female.png" },
    { name: "Quentin", gender: "male", image: "male.png" },
    { name: "Rachel", gender: "female", image: "female.png" },
    { name: "Sam", gender: "male", image: "male.png" },
    { name: "Tina", gender: "female", image: "female.png" },
  ];
}

// --- Classroom Rendering Functions ---
function renderClassroom() {
  classroomDiv.innerHTML = "";
  for (let i = 0; i < tables; i++) {
    const tableElement = document.createElement("div");
    tableElement.className = "table";
    tableElement.innerHTML = `<h3>${
      parseInt(i / 3) + 1
    }-nji hatar</h3><ul></ul>`;
    const ul = tableElement.querySelector("ul");

    const student1 = students[i * 2];
    const student2 = students[i * 2 + 1];

    if (student1 || student2) {
      const studentGroup = document.createElement("li");

      if (student1) {
        studentGroup.innerHTML += `<img src="${student1.image}" alt="${student1.name}" class="student-img"><span>${student1.name}</span>`;
      }
      if (student2) {
        studentGroup.innerHTML += `<img src="${student2.image}" alt="${student2.name}" class="student-img"><span>${student2.name}</span>`;
      }
      ul.appendChild(studentGroup);
    }
    classroomDiv.appendChild(tableElement);
  }
}

// --- Student Menu Functions (Add, Delete, Modify, Swap) ---
function renderStudentMenu() {
  studentList.innerHTML = "";
  students.forEach((student) => {
    const studentItem = document.createElement("li");
    studentItem.textContent = student.name;
    studentItem.setAttribute("data-student-name", student.name);

    const actionsDiv = document.createElement("div");
    actionsDiv.className = "actions";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✖";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = (e) => {
      e.stopPropagation();
      deleteStudent(student);
    };

    const editBtn = document.createElement("button");
    editBtn.textContent = "✎";
    editBtn.className = "edit-btn";
    editBtn.onclick = (e) => {
      e.stopPropagation();
      modifyStudent(student);
    };

    actionsDiv.appendChild(editBtn);
    actionsDiv.appendChild(deleteBtn);
    studentItem.appendChild(actionsDiv);

    studentItem.addEventListener("click", () => handleStudentClick(student));
    studentList.appendChild(studentItem);
  });
  updateSelectionStyles();
}

function handleStudentClick(student) {
  if (selectedStudent) {
    if (selectedStudent.name === student.name) {
      selectedStudent = null;
    } else {
      const index1 = students.findIndex((s) => s.name === selectedStudent.name);
      const index2 = students.findIndex((s) => s.name === student.name);

      if (index1 !== -1 && index2 !== -1) {
        // Perform the swap
        [students[index1], students[index2]] = [
          students[index2],
          students[index1],
        ];
        selectedStudent = null;
        saveData();
        renderClassroom();
        renderStudentMenu();
        // Corrected alert message
        alert(
          `${students[index1].name} bilen ${students[index2].name} ýerini çalyşdy.`
        );
        return;
      }
    }
  } else {
    selectedStudent = student;
  }
  updateSelectionStyles();
}

function updateSelectionStyles() {
  document.querySelectorAll("#student-list li").forEach((li) => {
    li.classList.remove("selected");
    if (
      selectedStudent &&
      li.getAttribute("data-student-name") === selectedStudent.name
    ) {
      li.classList.add("selected");
    }
  });
}

function deleteStudent(student) {
  if (confirm(`Are you sure you want to delete ${student.name}?`)) {
    const index = students.findIndex((s) => s.name === student.name);
    if (index > -1) {
      students.splice(index, 1);
      saveData();
      renderClassroom();
      renderStudentMenu();
    }
  }
}

function modifyStudent(student) {
  const newName = prompt(` ${student.name}-nyň adyny üýtgetmek`, student.name);
  if (newName) {
    student.name = newName;
    const newGender = prompt(
      ` ${newName}-nyň jynsyny üýtgetmek (male/female):`,
      student.gender
    );
    if (newGender) {
      student.gender = newGender.toLowerCase();
      student.image = student.gender === "female" ? "female.png" : "male.png";
    }
    saveData();
    renderClassroom();
    renderStudentMenu();
  }
}

// --- Calendar Functions ---
function isHolidayOrWeekend(date) {
  const dayOfWeek = date.getDay();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  const dateString = `${month}-${day}`;
  // Removed Saturday from the weekend check
  return dayOfWeek === 0 || holidays.includes(dateString);
}

function renderCalendar() {
  calendarDiv.innerHTML = "";
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const dayNames = [
    "Duşenbe",
    "Sişenbe",
    "Çarşenbe",
    "Penşenbe",
    "Anna",
    "Şenbe",
    "Ýekşenbe",
  ];

  // Update calendar header
  document.querySelector("#calendar-container h2").textContent =
    today.toLocaleString("default", { month: "long" }) + " " + currentYear;

  dayNames.forEach((day) => {
    const dayNameElement = document.createElement("div");
    dayNameElement.className = "day-name";
    dayNameElement.textContent = day;
    calendarDiv.appendChild(dayNameElement);
  });

  // Adjust first day of month to start on Monday
  const offset = firstDay === 0 ? 6 : firstDay - 1;
  for (let i = 0; i < offset; i++) {
    const emptyDay = document.createElement("div");
    emptyDay.className = "day disabled";
    calendarDiv.appendChild(emptyDay);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(currentYear, currentMonth, day);
    const dayElement = document.createElement("div");
    dayElement.className = "day";
    dayElement.textContent = day;

    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const dayOfMonth = date.getDate().toString().padStart(2, "0");
    const dateString = `${month}-${dayOfMonth}`;

    if (holidays.includes(dateString)) {
      dayElement.classList.add("holiday");
    }

    if (date.getDay() === 0) {
      dayElement.classList.add("weekend");
    }

    calendarDiv.appendChild(dayElement);
  }
}

// --- Main Application Logic ---
function autoChangeDay() {
  const lastActiveDate = localStorage.getItem("lastActiveDate");
  const today = new Date().toDateString();

  if (lastActiveDate !== today) {
    let tempDate = new Date(lastActiveDate);
    while (tempDate.toDateString() !== today) {
      tempDate.setDate(tempDate.getDate() + 1);
      if (!isHolidayOrWeekend(tempDate)) {
        const firstRowStudents = students.slice(0, 6);
        const remainingStudents = students.slice(6);
        students = [...remainingStudents, ...firstRowStudents];
      }
    }
  }
  saveData();
}

// --- Event Listeners and Initialization ---
addStudentBtn.addEventListener("click", () => {
  const studentName = prompt("Okuwçynyň familiýasyny we adyny giriziň:");
  if (!studentName) return;

  const studentGender = prompt(
    "Okuwçynyň jynsyny giriziň (male/female):"
  ).toLowerCase();
  const studentImage = studentGender === "female" ? "female.png" : "male.png";

  students.push({
    name: studentName,
    gender: studentGender,
    image: studentImage,
  });
  saveData();
  renderClassroom();
  renderStudentMenu();
});

addTableBtn.addEventListener("click", () => {
  tables++;
  saveData();
  renderClassroom();
});

// dltTableBtn is not in the HTML, so this won't work.
// You need to add a button with id="dltTableBtn" to your HTML.
dltTableBtn.addEventListener("click", () => {
  tables--;
  if (tables < 1) tables = 1; // Prevent tables from going below 1
  saveData();
  renderClassroom();
});

addHolidayBtn.addEventListener("click", () => {
  const holidayDate = prompt("Baýramçylygy giriziň (MM-DD):");
  if (holidayDate) {
    holidays.push(holidayDate);
    alert(`${holidayDate} baýramçylyk günlerine goşuldy`);
    saveData();
    renderCalendar();
  }
});

dltHolidayBtn.addEventListener("click", () => {
  const holidayToDelete = prompt(
    "Baýramçylygy öçürmek üçin senesini giriziň (MM-DD):"
  );
  if (holidayToDelete) {
    const index = holidays.indexOf(holidayToDelete);
    if (index > -1) {
      holidays.splice(index, 1);
      alert(`${holidayToDelete} baýramçylyk günlerinden aýryldy.`);
      saveData();
      renderCalendar();
    } else {
      alert("Bu senesi baýramçylyk günlerinde tapylmady.");
    }
  }
});

loadData();

if (students.length === 0) {
  students = getInitialData();
  saveData();
}

autoChangeDay();

renderClassroom();
renderCalendar();
renderStudentMenu();
