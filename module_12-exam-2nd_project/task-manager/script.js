const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const alertBox = document.getElementById('alertBox');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';

    const span = document.createElement('span');
    span.textContent = task.text;
    if (task.completed) {
      span.classList.add('text-decoration-line-through', 'text-muted');
    }

    span.style.cursor = 'pointer';
    span.onclick = () => toggleComplete(index);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-danger btn-sm';
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = () => deleteTask(index);

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  taskCount.textContent = tasks.length;
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function showAlert(message, type = 'success') {
  alertBox.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>`;
  setTimeout(() => {
    alertBox.innerHTML = '';
  }, 3000);
}

function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) {
    showAlert('Please enter a task!', 'warning');
    return;
  }

  tasks.push({ text: taskText, completed: false });
  taskInput.value = '';
  renderTasks();
  showAlert('Task added successfully!');
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
  showAlert('Task deleted successfully!', 'danger');
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
  showAlert(tasks[index].completed ? 'Task marked as completed!' : 'Task marked as incomplete!', 'info');
}

addTaskBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') addTask();
});

renderTasks(); // Initial load
