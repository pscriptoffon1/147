const inp1 = document.getElementById('inp1');
const inp2 = document.getElementById('inp2');
const inp3 = document.getElementById('inp3');
const inp4 = document.getElementById('inp4');
const todoList = document.getElementById('todoList');

let todos = [];

function inp6() {
    let val = document.getElementById('inp4').value.trim().toLowerCase();

    let filteredTodos = todos.filter(todo =>
        todo.text.toLowerCase().includes(val)
    );

    todoList.innerHTML = '';

    if (filteredTodos.length > 0) {
        filteredTodos.forEach((todo) => {
            const index = todos.indexOf(todo);

            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            li.innerHTML = `
                <input type="checkbox" ${todo.completed ? 'checked' : ''} 
                    onchange="toggleTodo(${index}, this.checked)">
                <span class="todo-text">${todo.text}</span>
                <button onclick="deleteTodo(${index})">Delete</button>
            `;
            todoList.appendChild(li);
        });
    } else {
        todoList.innerHTML = '<li class="empty-state">Пусто!</li>';
    }
}

function addTodo() {
    const text1 = inp1.value.trim();
    const text2 = inp2.value.trim();
    const text3 = inp3.value.trim();
    const text4 = inp4.value.trim();

    if (text1 && text2 && text3) {
        todos.push({
            text: `${text1} — ${text2} — ${text3} — ${text4}`,
            completed: false,
            date: Date.now()
        });

        inp1.value = '';
        inp2.value = '';
        inp3.value = '';
        inp4.value = '';

        renderTodos();
    }
}

function renderTodos() {
    todoList.innerHTML = '';

    if (todos.length === 0) {
        todoList.innerHTML = '';
        return;
    }

    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <input type="checkbox" ${todo.completed ? 'checked' : ''} 
                onchange="toggleTodo(${index}, this.checked)">
            <span class="todo-text">${todo.text}</span>
            <button onclick="deleteTodo(${index})">Delete</button>
        `;
        todoList.appendChild(li);
    });
}

function toggleTodo(index, checked) {
    todos[index].completed = checked;
    renderTodos();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}

const addBtn = document.getElementById('addBtn');
addBtn.addEventListener('click', addTodo);

renderTodos();
