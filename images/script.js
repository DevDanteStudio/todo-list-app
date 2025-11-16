// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {

    // Get all elements
    const taskInput = document.getElementById('taskInput');
    const prioritySelect = document.getElementById('prioritySelect');
    const searchInput = document.getElementById('searchInput');
    const addBtn = document.getElementById('addBtn');
    const tasksContainer = document.getElementById('tasksContainer');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const clearBtn = document.getElementById('clearBtn');
    const totalCount = document.getElementById('totalCount');
    const activeCount = document.getElementById('activeCount');
    const completedCount = document.getElementById('completedCount');

    // State
    let tasks = [];
    let currentFilter = 'all';
    let searchQuery = '';

    // Load tasks from localStorage
    loadTasks();

    // Event Listeners
    addBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    searchInput.addEventListener('input', function(e) {
        searchQuery = e.target.value.toLowerCase();
        renderTasks();
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.filter;
            renderTasks();
        });
    });

    clearBtn.addEventListener('click', clearCompleted);

    // Functions
    function addTask() {
        const text = taskInput.value.trim();
        
        if (text === '') {
            return;
        }

        const task = {
            id: Date.now(),
            text: text,
            completed: false,
            priority: prioritySelect.value,
            createdAt: new Date().toISOString()
        };

        tasks.push(task);
        taskInput.value = '';
        prioritySelect.value = 'medium';
        saveTasks();
        renderTasks();
        updateStats();
    }

    function toggleTask(id) {
        tasks = tasks.map(task => {
            if (task.id === id) {
                return { ...task, completed: !task.completed };
            }
            return task;
        });
        saveTasks();
        renderTasks();
        updateStats();
    }

    function deleteTask(id) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        renderTasks();
        updateStats();
    }

    function editTask(id) {
        const taskElement = document.querySelector(`[data-id="${id}"]`);
        const textElement = taskElement.querySelector('.task-text');
        const editBtn = taskElement.querySelector('.edit-btn');
        const deleteBtn = taskElement.querySelector('.delete-btn');
        const priorityBadge = taskElement.querySelector('.priority-badge');
        const timestamp = taskElement.querySelector('.task-timestamp');
        
        const currentText = textElement.textContent;
        
        // Create edit input
        const editInput = document.createElement('input');
        editInput.type = 'text';
        editInput.className = 'edit-input';
        editInput.value = currentText;
        
        // Create save button
        const saveBtn = document.createElement('button');
        saveBtn.className = 'save-btn';
        saveBtn.textContent = 'Save';
        
        // Create cancel button
        const cancelBtn = document.createElement('button');
        cancelBtn.className = 'cancel-btn';
        cancelBtn.textContent = 'Cancel';
        
        // Hide priority and timestamp during edit
        if (priorityBadge) priorityBadge.style.display = 'none';
        if (timestamp) timestamp.style.display = 'none';
        
        // Replace text with input
        textElement.replaceWith(editInput);
        editBtn.replaceWith(saveBtn);
        deleteBtn.replaceWith(cancelBtn);
        
        editInput.focus();
        
        // Save on click
        saveBtn.addEventListener('click', function() {
            saveEdit(id, editInput.value);
        });
        
        // Save on Enter
        editInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                saveEdit(id, editInput.value);
            }
        });
        
        // Cancel edit
        cancelBtn.addEventListener('click', function() {
            renderTasks();
        });
    }

    function saveEdit(id, newText) {
        if (newText.trim() === '') {
            return;
        }
        
        tasks = tasks.map(task => {
            if (task.id === id) {
                return { ...task, text: newText.trim() };
            }
            return task;
        });
        
        saveTasks();
        renderTasks();
    }

    function clearCompleted() {
        tasks = tasks.filter(task => !task.completed);
        saveTasks();
        renderTasks();
        updateStats();
    }

    function getTimeAgo(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const seconds = Math.floor((now - date) / 1000);
        
        if (seconds < 60) return 'just now';
        if (seconds < 3600) return Math.floor(seconds / 60) + 'm ago';
        if (seconds < 86400) return Math.floor(seconds / 3600) + 'h ago';
        return Math.floor(seconds / 86400) + 'd ago';
    }

    function renderTasks() {
        // Filter tasks by completion status
        let filteredTasks = tasks;
        if (currentFilter === 'active') {
            filteredTasks = tasks.filter(task => !task.completed);
        } else if (currentFilter === 'completed') {
            filteredTasks = tasks.filter(task => task.completed);
        }

        // Filter by search query
        if (searchQuery) {
            filteredTasks = filteredTasks.filter(task =>
                task.text.toLowerCase().includes(searchQuery)
            );
        }

        // Sort by priority (high -> medium -> low)
        const priorityOrder = { high: 1, medium: 2, low: 3 };
        filteredTasks.sort((a, b) => {
            if (a.completed !== b.completed) {
                return a.completed ? 1 : -1;
            }
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        });

        // Clear container
        tasksContainer.innerHTML = '';

        // Show empty state
        if (filteredTasks.length === 0) {
            const emptyMessage = searchQuery ? 'No tasks found matching your search' :
                                currentFilter === 'all' ? 'No tasks yet. Add one above!' :
                                currentFilter === 'active' ? 'No active tasks!' :
                                'No completed tasks yet!';
            
            tasksContainer.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📝</div>
                    <p>${emptyMessage}</p>
                </div>
            `;
            return;
        }

        // Render tasks
        filteredTasks.forEach(task => {
            const taskElement = document.createElement('div');
            taskElement.className = `task-item priority-${task.priority} ${task.completed ? 'completed' : ''}`;
            taskElement.dataset.id = task.id;
            
            taskElement.innerHTML = `
                <button class="check-btn">
                    ${task.completed ? '✅' : '⭕'}
                </button>
                <span class="priority-badge ${task.priority}">${task.priority}</span>
                <span class="task-text">${task.text}</span>
                <span class="task-timestamp">${getTimeAgo(task.createdAt)}</span>
                <button class="edit-btn">✏️</button>
                <button class="delete-btn">🗑️</button>
            `;

            // Add event listeners
            const checkBtn = taskElement.querySelector('.check-btn');
            const editBtn = taskElement.querySelector('.edit-btn');
            const deleteBtn = taskElement.querySelector('.delete-btn');

            checkBtn.addEventListener('click', () => toggleTask(task.id));
            editBtn.addEventListener('click', () => editTask(task.id));
            deleteBtn.addEventListener('click', () => deleteTask(task.id));

            tasksContainer.appendChild(taskElement);
        });

        updateStats();
    }

    function updateStats() {
        const total = tasks.length;
        const active = tasks.filter(task => !task.completed).length;
        const completed = tasks.filter(task => task.completed).length;

        totalCount.textContent = total;
        activeCount.textContent = active;
        completedCount.textContent = completed;

        // Show/hide clear button
        if (completed > 0) {
            clearBtn.style.display = 'block';
        } else {
            clearBtn.style.display = 'none';
        }
    }

    function saveTasks() {
        localStorage.setItem('todoTasks', JSON.stringify(tasks));
    }

    function loadTasks() {
        const saved = localStorage.getItem('todoTasks');
        if (saved) {
            tasks = JSON.parse(saved);
            renderTasks();
        }
    }

    // Initial render
    renderTasks();
    updateStats();

    // Update timestamps every minute
    setInterval(() => {
        const timestamps = document.querySelectorAll('.task-timestamp');
        timestamps.forEach((el, index) => {
            if (tasks[index]) {
                el.textContent = getTimeAgo(tasks[index].createdAt);
            }
        });
    }, 60000);

});