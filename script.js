// ===========================
// Étape 2 : Variables globales
// ===========================

let tasks = []; // tableau d'objets { text: "...", done: false }

// ===========================
// Chargement depuis localStorage
// ===========================
if (localStorage.getItem("tasks")) {
    tasks = JSON.parse(localStorage.getItem("tasks"));
}
renderTasks();

// ===========================
// Étape 6 : Fonctions
// ===========================

// Ajouter une tâche
function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") return;

    const task = {
        text: text,
        done: false
    };

    tasks.push(task);
    save();
    renderTasks();

    input.value = "";
}

// Supprimer
function deleteTask(index) {
    tasks.splice(index, 1);
    save();
    renderTasks();
}

// Terminer
function toggleTask(index) {
    tasks[index].done = !tasks[index].done;
    save();
    renderTasks();
}

// Sauvegarder
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Réaffichage
function renderTasks() {
    const list = document.getElementById("taskList");
    const search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    tasks.forEach((task, index) => {
        if (!task.text.toLowerCase().includes(search)) return;

        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;
        if (task.done) span.classList.add("completed");

        const btnDone = document.createElement("button");
        btnDone.textContent = "Terminer";
        btnDone.onclick = () => toggleTask(index);

        const btnDelete = document.createElement("button");
        btnDelete.textContent = "Supprimer";
        btnDelete.onclick = () => deleteTask(index);

        li.appendChild(span);
        li.appendChild(btnDone);
        li.appendChild(btnDelete);

        list.appendChild(li);
    });

    updateStats();
}

function updateStats() {
    document.getElementById("countTotal").textContent = "Total : " + tasks.length;
    document.getElementById("countDone").textContent =
        "Terminées : " + tasks.filter(t => t.done).length;
}

// ===========================
// Étape 4 : Événements
// ===========================

// Bouton ajouter
document.getElementById("addBtn").addEventListener("click", addTask);

// Touche Entrée
document.getElementById("taskInput").addEventListener("keypress", e => {
    if (e.key === "Enter") addTask();
});

// Recherche
document.getElementById("search").addEventListener("input", renderTasks);

// Tout supprimer
document.getElementById("clearAll").addEventListener("click", () => {
    tasks = [];
    save();
    renderTasks();
});
