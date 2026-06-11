// server.js — To-Do List App Backend
const express = require('express');
const cors    = require('cors');
const fs      = require('fs');
const path    = require('path');
const { v4: uuidv4 } = require('uuid');

const app  = express();
const PORT = process.env.PORT || 3000;
const DB   = path.join(__dirname, 'data', 'todos.json');

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Helpers ───────────────────────────────────────────────────────────────────
function ensureDB() {
  const dir = path.join(__dirname, 'data');
  if (!fs.existsSync(dir))  fs.mkdirSync(dir);
  if (!fs.existsSync(DB))   fs.writeFileSync(DB, JSON.stringify({ todos: [] }, null, 2));
}

function readTodos() {
  ensureDB();
  return JSON.parse(fs.readFileSync(DB, 'utf-8')).todos;
}

function writeTodos(todos) {
  ensureDB();
  fs.writeFileSync(DB, JSON.stringify({ todos }, null, 2));
}

// ── Routes ────────────────────────────────────────────────────────────────────

// GET /api/todos — list all todos
app.get('/api/todos', (req, res) => {
  res.json({ todos: readTodos() });
});

// POST /api/todos — create a new todo
app.post('/api/todos', (req, res) => {
  const { title, priority = 'medium' } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required.' });
  }

  const validPriorities = ['low', 'medium', 'high'];
  if (!validPriorities.includes(priority)) {
    return res.status(400).json({ error: 'Priority must be low, medium, or high.' });
  }

  const todo = {
    id:        uuidv4(),
    title:     title.trim(),
    priority,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  const todos = readTodos();
  todos.push(todo);
  writeTodos(todos);

  res.status(201).json({ message: 'Todo created.', todo });
});

// PATCH /api/todos/:id — update title, priority, or toggle completed
app.patch('/api/todos/:id', (req, res) => {
  const todos = readTodos();
  const idx   = todos.findIndex(t => t.id === req.params.id);

  if (idx === -1) return res.status(404).json({ error: 'Todo not found.' });

  const { title, priority, completed } = req.body;

  if (title     !== undefined) todos[idx].title     = title.trim();
  if (priority  !== undefined) todos[idx].priority  = priority;
  if (completed !== undefined) todos[idx].completed = completed;

  writeTodos(todos);
  res.json({ message: 'Todo updated.', todo: todos[idx] });
});

// DELETE /api/todos/:id — delete a todo
app.delete('/api/todos/:id', (req, res) => {
  let todos  = readTodos();
  const before = todos.length;
  todos = todos.filter(t => t.id !== req.params.id);

  if (todos.length === before) return res.status(404).json({ error: 'Todo not found.' });

  writeTodos(todos);
  res.json({ message: 'Todo deleted.' });
});

// DELETE /api/todos/completed/all — clear all completed todos
app.delete('/api/todos/completed/all', (req, res) => {
  const todos = readTodos().filter(t => !t.completed);
  writeTodos(todos);
  res.json({ message: 'Completed todos cleared.', todos });
});

// ── Serve frontend ────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅  To-Do App running at http://localhost:${PORT}\n`);
});

module.exports = app;
echo "// Todo App API" >> server.js