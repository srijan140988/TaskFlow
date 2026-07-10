const loginForm = document.getElementById("loginForm");

const loginPage = document.getElementById("loginPage");

const dashboard = document.getElementById("dashboard");

const taskModal = document.getElementById("taskModal");

const taskForm = document.getElementById("taskForm");

const taskTable = document.getElementById("taskTable");


let tasks = [
    {
        id: "EMP001",
        name: "Rahul Sharma",
        title: "Develop Login Page",
        status: "Completed"
    },
    {
        id: "EMP002",
        name: "Priya Singh",
        title: "Database Integration",
        status: "Pending"
    },
    {
        id: "EMP003",
        name: "Aman Verma",
        title: "Dashboard UI Design",
        status: "Completed"
    }
];


loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;


    if (username === "admin" && password === "admin123") {

        loginPage.classList.add("hidden");

        dashboard.classList.remove("hidden");

        renderTasks();

    } else {

        document.getElementById("loginError").innerText =
            "Invalid username or password";

    }

});


function logout() {

    dashboard.classList.add("hidden");

    loginPage.classList.remove("hidden");

    loginForm.reset();

}


function openModal() {

    taskModal.classList.remove("hidden");

}


function closeModal() {

    taskModal.classList.add("hidden");

}


taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const newTask = {

        id: document.getElementById("employeeId").value,

        name: document.getElementById("employeeName").value,

        title: document.getElementById("taskTitle").value,

        status: document.getElementById("taskStatus").value

    };


    tasks.push(newTask);

    taskForm.reset();

    closeModal();

    renderTasks();

});


function renderTasks(taskList = tasks) {

    taskTable.innerHTML = "";


    taskList.forEach((task, index) => {

        const row = document.createElement("tr");


        row.innerHTML = `

            <td>${task.id}</td>

            <td><strong>${task.name}</strong></td>

            <td>${task.title}</td>

            <td>

                <span class="status ${task.status.toLowerCase()}">

                    ${task.status}

                </span>

            </td>

            <td>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${index})"
                >

                    Delete

                </button>

            </td>

        `;


        taskTable.appendChild(row);

    });


    updateStatistics();

}


function deleteTask(index) {

    tasks.splice(index, 1);

    renderTasks();

}


function updateStatistics() {

    const completed =
        tasks.filter(task => task.status === "Completed").length;


    const pending =
        tasks.filter(task => task.status === "Pending").length;


    document.getElementById("totalTasks").innerText =
        tasks.length;


    document.getElementById("completedTasks").innerText =
        completed;


    document.getElementById("pendingTasks").innerText =
        pending;

}


function searchTasks() {

    const search =
        document.getElementById("searchInput")
        .value
        .toLowerCase();


    const filteredTasks = tasks.filter(task =>

        task.name.toLowerCase().includes(search) ||

        task.id.toLowerCase().includes(search) ||

        task.title.toLowerCase().includes(search)

    );


    renderTasks(filteredTasks);

}