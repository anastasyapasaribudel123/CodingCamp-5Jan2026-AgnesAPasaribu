// Temporary Storage for Todo Items
let todos = [];

// Function to Add Todo Item
function addTodo() { 
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');

    if (todoInput.value === '' || todoDate.value === '') {
        alert('Please fill in both the todo item and the date.');
    } else {
        const newTodo = {
            task: todoInput.value,
            // Format: YYYY-MM-DD
            date: todoDate.value,
            done: false 
        };
        
        todos.push(newTodo);
        renderTodos();
        
        // Clear input fields
        todoInput.value = '';
        todoDate.value = '';
    }
}

// Function to toggle done/undone (Moved outside so it can be accessed globally)
function toggleDone(index) { 
    todos[index].done = !todos[index].done; 
    
    // After the status changes, check the active filters to keep the list in sync
    const filterValue = document.getElementById("filter-Btn").value;
    filterTodo(filterValue);
}

// Function to render todo items
function renderTodos(filteredTodos = todos) {
    // Clear existing list
    const todoList = document.getElementById('todo-list');
    todoList.innerHTML = ''; 

    if (filteredTodos.length === 0) {
        todoList.innerHTML = '<li>No todos available</li>';
        return;
    }

    filteredTodos.forEach((todo, index) => { 
        // Finding the original index in the main 'todos' array for the toggle function
        const originalIndex = todos.indexOf(todo);

        todoList.innerHTML += `
        <li class="flex justify-between items-center border-b py-3">
        <li class="todo-item py-2 border-b flex justify-between items-center"> 
            <div>
                <p class="text-xl ${todo.done ? 'line-through text-gray-400' : 'text-black'}"> 
                    ${todo.task} 
                </p>
                <small class="text-gray-500">${todo.date}</small>
            </div>
        </li>`;
    });
}

// Function to Filter Todo Items (Triggered by 'onchange' in HTMLL)
function filterTodo(criteria) { 
    const now = new Date();
    // Reset the time to 00:00:00 for accurate date comparison
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayStr = today.toISOString().split('T')[0];

    let result = todos;

    if (criteria === 'done') { 
        result = todos.filter(todo => todo.done); 
    } else if (criteria === 'undone') { 
        result = todos.filter(todo => !todo.done); 
    } else if (criteria === 'past') {
        // Past: Input date < Today's date
        result = todos.filter(todo => todo.date < todayStr);
    } else if (criteria === 'today') {
        // Today
        result = todos.filter(todo => todo.date === todayStr);
    } else if (criteria === 'future') {
        // Future: Input date > Today's date
        result = todos.filter(todo => todo.date > todayStr);
    } else if (criteria === 'thisMonth') {
        // This Month (Same Month & Year)
        result = todos.filter(todo => {
            const d = new Date(todo.date);
            return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
        });
    } else if (criteria === 'thisYear') {
        // This Year
        result = todos.filter(todo => {
            const d = new Date(todo.date);
            return d.getFullYear() === now.getFullYear();
        });
    }

    renderTodos(result);
}
// Function to Remove All
function removeAllTodo() { 
    if (confirm("Delete all tasks?")) {
        todos = [];
        renderTodos();
    }
}