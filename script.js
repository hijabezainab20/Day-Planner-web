
// PRESET STUDENT ROUTINE (makes it feel real)
let tasks = JSON.parse(localStorage.getItem("tasks")) || [
    { time: "08:00", text: "Wake up & Morning routine", done: false },
    { time: "09:00", text: "University / Classes", done: false },
    { time: "12:00", text: "Study Session", done: false },
    { time: "15:00", text: "Project / Coding Practice", done: false },
    { time: "18:00", text: "Exercise / Walk", done: false },
    { time: "20:00", text: "Revision & Review", done: false }
];

let currentFilter = "all";

// save to storage
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// render tasks
function render() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    let filtered = tasks.filter(t => {
        if (currentFilter === "pending") return !t.done;
        if (currentFilter === "done") return t.done;
        return true;
    });

    filtered.sort((a,b) => a.time.localeCompare(b.time));

    filtered.forEach((t, i) => {
        list.innerHTML += `
            <div class="task ${t.done ? "done" : ""}">
                <span>${t.time} - ${t.text}</span>
                <div>
                    <button onclick="toggleDone(${tasks.indexOf(t)})">✔</button>
                    <button onclick="del(${tasks.indexOf(t)})">🗑</button>
                </div>
            </div>
        `;
    });

    updateStats();
}

// stats system
function updateStats() {
    let total = tasks.length;
    let done = tasks.filter(t => t.done).length;

    document.getElementById("stats").innerText =
        `Total: ${total} | Completed: ${done} | Pending: ${total - done}`;
}

// add task
function addTask() {
    let task = document.getElementById("task").value;
    let time = document.getElementById("time").value;

    if (!task || !time) return alert("Fill both fields");

    tasks.push({ time, text: task, done: false });

    document.getElementById("task").value = "";

    save();
    render();
}

// toggle done
function toggleDone(i) {
    tasks[i].done = !tasks[i].done;
    save();
    render();
}

// delete
function del(i) {
    tasks.splice(i, 1);
    save();
    render();
}

// filters
function filterAll() { currentFilter = "all"; render(); }
function filterPending() { currentFilter = "pending"; render(); }
function filterDone() { currentFilter = "done"; render(); }

// init
render();