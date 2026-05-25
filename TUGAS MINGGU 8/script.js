// ========== DATA ==========
let tasks = [];
let currentFilter = 'all';

// Ambil elemen DOM
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const clearCompletedBtn = document.getElementById('clearCompleted');

// ========== FUNGSI UTAMA ==========

// Load data dari localStorage saat halaman dibuka
function loadTasks() {
    const savedTasks = localStorage.getItem('todoTasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
    renderTasks();
}

// Simpan data ke localStorage
function saveTasks() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

// Tampilkan tugas ke layar
function renderTasks() {
    // Filter tugas berdasarkan pilihan
    let filteredTasks = tasks;
    
    if (currentFilter === 'active') {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    }
    
    // Jika tidak ada tugas
    if (filteredTasks.length === 0) {
        taskList.innerHTML = '<div class="empty-message">✨ Belum ada tugas ✨</div>';
    } else {
        taskList.innerHTML = filteredTasks.map(task => {
            // Cari index asli untuk ID yang benar
            return `
                <li class="task-item" data-id="${task.id}">
                    <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} 
                           onchange="toggleTask('${task.id}')">
                    <span class="task-text ${task.completed ? 'completed' : ''}">${escapeHtml(task.text)}</span>
                    <span class="task-date">${task.date}</span>
                    <button class="delete-btn" onclick="deleteTask('${task.id}')">Hapus</button>
                </li>
            `;
        }).join('');
    }
    
    updateStats();
}

// Update statistik (total, selesai, tersisa)
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;
    
    document.getElementById('totalTasks').textContent = total;
    document.getElementById('completedTasks').textContent = completed;
    document.getElementById('activeTasks').textContent = active;
}

// Tambah tugas baru
function addTask() {
    const text = taskInput.value.trim();
    
    if (text === '') {
        alert('Masukkan tugas terlebih dahulu!');
        return;
    }
    
    const newTask = {
        id: Date.now().toString(),
        text: text,
        completed: false,
        date: new Date().toLocaleDateString('id-ID')
    };
    
    tasks.push(newTask);
    saveTasks();
    renderTasks();
    taskInput.value = '';
    taskInput.focus();
}

// Tandai tugas selesai / belum selesai
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
    }
}

// Hapus tugas
function deleteTask(id) {
    if (confirm('Yakin ingin menghapus tugas ini?')) {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks();
    }
}

// Hapus semua tugas yang sudah selesai
function clearCompleted() {
    const completedTasks = tasks.filter(t => t.completed);
    
    if (completedTasks.length === 0) {
        alert('Tidak ada tugas yang selesai!');
        return;
    }
    
    if (confirm(`Hapus ${completedTasks.length} tugas yang sudah selesai?`)) {
        tasks = tasks.filter(t => !t.completed);
        saveTasks();
        renderTasks();
    }
}

// Fungsi untuk mengamankan teks dari XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ========== FILTER ==========
function setFilter(filter) {
    currentFilter = filter;
    
    // Update tampilan tombol filter
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    renderTasks();
}

// ========== EVENT LISTENER ==========
addBtn.addEventListener('click', addTask);
clearCompletedBtn.addEventListener('click', clearCompleted);

// Enter key untuk menambah tugas
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Tombol filter
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        setFilter(btn.dataset.filter);
    });
});

// ========== INIT ==========
loadTasks();