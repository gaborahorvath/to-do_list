// DOM elemek kiválasztása
const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');
const errorMessage = document.getElementById('errorMessage');

// Feladatok tömbjének betöltése a LocalStorage-ből, vagy üres tömb inicializálása
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Alkalmazás indítása: adatok renderelése
renderTasks();

// --- Eseményfigyelők ---

// Gombnyomásra hozzáadás
addButton.addEventListener('click', addTask);

// Enter billentyűre hozzáadás
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// --- Fő funkciók ---

// Új feladat hozzáadása (Lefedi a TC-01 és TC-02 teszteseteket)
function addTask() {
    const taskText = taskInput.value.trim();

    // Validáció: üres mező ellenőrzése
    if (taskText === '') {
        errorMessage.style.display = 'block';
        taskInput.style.borderColor = 'var(--danger-color)';
        return;
    }

    // Hibaüzenet eltüntetése, ha van szöveg
    errorMessage.style.display = 'none';
    taskInput.style.borderColor = '#ddd';

    // Új feladat objektum létrehozása
    const newTask = {
        id: Date.now(), // Egyedi azonosító időbélyeg alapján
        text: taskText,
        completed: false
    };

    // Hozzáadás a memóriához, mentés és DOM frissítés
    tasks.push(newTask);
    saveTasks();
    renderTasks();

    // Input mező ürítése és fókuszálása
    taskInput.value = '';
    taskInput.focus();
}

// Feladat státuszának váltása (Lefedi a TC-03 tesztesetet)
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    
    saveTasks();
    renderTasks();
}

// Feladat törlése (Lefedi a TC-04 tesztesetet)
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

// Adatok mentése a LocalStorage-be (Lefedi a TC-05 tesztesetet)
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Felület újra-renderelése a 'tasks' tömb alapján
function renderTasks() {
    // Lista kiürítése az újrarajzolás előtt
    taskList.innerHTML = '';

    // Elemek generálása
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;

        // Belső HTML struktúra összeállítása
        li.innerHTML = `
            <div class="task-content" onclick="toggleTask(${task.id})">
                <input type="checkbox" ${task.completed ? 'checked' : ''}>
                <span class="task-text">${task.text}</span>
            </div>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Törlés</button>
        `;

        taskList.appendChild(li);
    });
}