const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = 'tasks.json';

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname))); // serve CSS, JS, images

// View engine
app.set('view engine', 'ejs');
app.set('views', __dirname);

// Load tasks
function loadTasks() {
  if (!fs.existsSync(DATA_FILE)) {
    return [];
  }
  try {
    const tasks = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    if (!Array.isArray(tasks)) return [];
    return tasks;
  } catch {
    return [];
  }
}

// Save tasks
function saveTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

// Routes
app.get('/', (req, res) => {
  const tasks = loadTasks();
  res.render('landing', { tasks });
});

app.post('/add', (req, res) => {
  const tasks = loadTasks();
  const { heading, description } = req.body;
  tasks.push({ heading, description, done: false });
  saveTasks(tasks);
  res.redirect('/');
});

app.post('/edit/:index', (req, res) => {
  const tasks = loadTasks();
  const i = parseInt(req.params.index);
  if (isNaN(i) || i < 0 || i >= tasks.length) return res.redirect('/');
  tasks[i].heading = req.body.heading || tasks[i].heading;
  tasks[i].description = req.body.description || tasks[i].description;
  tasks[i].done = req.body.done === 'on';
  saveTasks(tasks);
  res.redirect('/');
});

app.post('/delete/:index', (req, res) => {
  const tasks = loadTasks();
  const i = parseInt(req.params.index);
  if (!isNaN(i) && i >= 0 && i < tasks.length) {
    tasks.splice(i, 1);
    saveTasks(tasks);
  }
  res.redirect('/');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
