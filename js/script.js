let tasks = [];

function renderTasks(list = tasks) {
  const table = document.getElementById('taskList');
  table.innerHTML = '';

  if (list.length === 0) {
    table.innerHTML = `<tr><td colspan="4" class="no-task">No task found</td></tr>`;
    return;
  }

  list.forEach((task, index) => {
    table.innerHTML += `
      <tr>
        <td>${task.text}</td>
        <td>${task.date || '-'}</td>
        <td>${task.completed ? 'Done' : 'Pending'}</td>
        <td class="actions">
          <button onclick="toggleStatus(${index})">Toggle</button>
          <button class="btn-delete" onclick="deleteTask(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function addTask() {
  const text = document.getElementById('taskInput').value;
  const date = document.getElementById('dateInput').value;

  if (!text) return alert('Task cannot be empty!');

  tasks.push({ text, date, completed: false });

  document.getElementById('taskInput').value = '';
  document.getElementById('dateInput').value = '';

  renderTasks();
}

function toggleStatus(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function deleteAll() {
  if (confirm('Delete all tasks?')) {
    tasks = [];
    renderTasks();
  }
}

function filterTasks() {
    const filterValue = document.getElementById('filter').value;
  
    let filtered = tasks;
    if (filterValue === "label") return;
    if (filterValue === 'completed') {
      filtered = tasks.filter(t => t.completed);
    } else if (filterValue === 'uncompleted') {
      filtered = tasks.filter(t => !t.completed);
    }
  
    renderTasks(filtered);
  }

  document.getElementById('filter').addEventListener('change', filterTasks);

