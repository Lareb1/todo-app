# ✅ My Tasks — To-Do List App

A minimal To-Do List manager built with **Node.js + Express** for Individual Assignment 1 (Software Development and DevOps).

---

## Features

- **Full CRUD** — Create, Read, Update, and Delete tasks
- **Priority levels** — Mark tasks as High, Medium, or Low priority
- **Persistent storage** — Tasks saved to a local JSON file (survive server restarts)
- **RESTful API** — Clean REST endpoints consumed by the frontend
- **Minimal frontend UI** — Single-page app in HTML, CSS, and vanilla JavaScript
- **Filter view** — Switch between All / Active / Completed tasks

---

## Tech Stack

| Layer    | Technology                     |
|----------|--------------------------------|
| Backend  | Node.js, Express               |
| Storage  | JSON file (data/todos.json)    |
| Frontend | HTML / CSS / Vanilla JS        |

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd todo-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
npm start
```

Open your browser at **http://localhost:3000**

---

## API Endpoints

| Method | Endpoint                       | Description                  |
|--------|--------------------------------|------------------------------|
| GET    | `/api/todos`                   | Get all todos                |
| POST   | `/api/todos`                   | Create a new todo            |
| PATCH  | `/api/todos/:id`               | Update title/priority/status |
| DELETE | `/api/todos/:id`               | Delete a todo                |
| DELETE | `/api/todos/completed/all`     | Clear all completed todos    |

### Example Requests

```bash
# Get all todos
curl http://localhost:3000/api/todos

# Create a todo
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Finish assignment", "priority": "high"}'

# Mark as completed
curl -X PATCH http://localhost:3000/api/todos/<id> \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# Delete a todo
curl -X DELETE http://localhost:3000/api/todos/<id>
```

---

## Project Structure

```
todo-app/
├── public/
│   └── index.html        # Frontend UI (HTML + CSS + JS)
├── data/
│   └── todos.json        # Persistent storage (auto-created)
├── server.js             # Express backend + all API routes
├── package.json
├── .gitignore
└── README.md
```

---

## SDLC Model

This project follows the **Iterative model**:
- Iteration 1: Set up Express server and basic CRUD API
- Iteration 2: Added persistent JSON storage
- Iteration 3: Built the frontend UI and connected it to the API

This model was chosen because features could be built and tested independently, and the app will be extended further in Assignment 2 (CI/CD, Docker, monitoring).

---

## Architecture

```
Browser (HTML / CSS / JS)
         │
         │  HTTP (fetch API)
         ▼
  Express Server (server.js)
         │
    ┌────┴────┐
    │         │
  CRUD      Static
  Routes    Files
    │
data/todos.json
(Persistent Storage)
```
echo "<!-- Todo App -->" >> README.md