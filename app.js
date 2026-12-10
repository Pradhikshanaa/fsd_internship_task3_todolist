const form = document.getElementById('form');
const input = document.getElementById('text');
const list = document.getElementById('list');
const message = document.getElementById('message');

let tasks = [];
try {
  const saved = JSON.parse(localStorage.getItem('practice-tasks') || '[]');
  if (Array.isArray(saved)) {
    tasks = saved
      .map(item => {
        if (typeof item === 'string') return { text: item, done: false };
        if (item && typeof item.text === 'string') {
          return { text: item.text, done: Boolean(item.done) };
        }
        return null;
      })
      .filter(Boolean);
  }
} catch {}

function save() {
  localStorage.setItem('practice-tasks', JSON.stringify(tasks));
}

function render(statusText = '') {
  list.replaceChildren();

  tasks.forEach((task, index) => {
    const row = document.createElement('li');
    if (task.done) {
      row.className = 'done';
    }

    const toggle = document.createElement('label');
    toggle.className = 'task-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.onchange = () => {
      tasks[index].done = checkbox.checked;
      save();
      render(checkbox.checked ? 'Task completed.' : 'Task marked incomplete.');
    };

    const label = document.createElement('span');
    label.className = 'task-text';
    label.textContent = task.text;

    toggle.append(checkbox, label);

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Delete';
    button.onclick = () => {
      tasks.splice(index, 1);
      save();
      render('Task deleted.');
    };

    row.append(toggle, button);
    list.append(row);
  });

  if (tasks.length === 0) {
    message.textContent = statusText || 'No tasks yet.';
  } else {
    message.textContent = statusText;
  }
}

form.onsubmit = e => {
  e.preventDefault();
  const text = input.value.trim();

  if (!text) {
    message.textContent = 'Please enter a task.';
    input.value = '';
    input.focus();
    return;
  }

  tasks.push({ text, done: false });
  save();
  render('Task added.');
  input.value = '';
  input.focus();
};

render();