const express = require("express");
const app = express();
const PORT = process.env.PORT || 4000;

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory storage for todos
let todos = [];
let nextId = 1;

// Helper function to find todo by ID
const findTodoById = (id) => todos.find((todo) => todo.id === id);

// Helper function to find todo index by ID
const findTodoIndexById = (id) => todos.findIndex((todo) => todo.id === id);

// Basic route
app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

// ============================================
// TODO API ENDPOINTS
// ============================================

// GET /api/todos - List all todos
app.get("/api/todos", (req, res) => {
  res.json({
    success: true,
    data: todos,
    count: todos.length,
  });
});

// GET /api/todos/:id - Get a single todo
app.get("/api/todos/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);

  // Validate ID is a number
  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      error: "Invalid ID format. ID must be a number.",
    });
  }

  const todo = findTodoById(id);

  if (!todo) {
    return res.status(404).json({
      success: false,
      error: `Todo with ID ${id} not found.`,
    });
  }

  res.json({
    success: true,
    data: todo,
  });
});

// POST /api/todos - Create a new todo
app.post("/api/todos", (req, res) => {
  const { title, completed } = req.body;

  // Validate title is provided
  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({
      success: false,
      error: "Title is required and must be a non-empty string.",
    });
  }

  // Create new todo
  const newTodo = {
    id: nextId++,
    title: title.trim(),
    completed: typeof completed === "boolean" ? completed : false,
    createdAt: new Date().toISOString(),
  };

  todos.push(newTodo);

  res.status(201).json({
    success: true,
    message: "Todo created successfully.",
    data: newTodo,
  });
});

// PUT /api/todos/:id - Update a todo
app.put("/api/todos/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);

  // Validate ID is a number
  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      error: "Invalid ID format. ID must be a number.",
    });
  }

  const todoIndex = findTodoIndexById(id);

  if (todoIndex === -1) {
    return res.status(404).json({
      success: false,
      error: `Todo with ID ${id} not found.`,
    });
  }

  const { title, completed } = req.body;

  // Validate at least one field is provided for update
  if (title === undefined && completed === undefined) {
    return res.status(400).json({
      success: false,
      error: "At least one field (title or completed) must be provided for update.",
    });
  }

  // Validate title if provided
  if (title !== undefined && (typeof title !== "string" || title.trim() === "")) {
    return res.status(400).json({
      success: false,
      error: "Title must be a non-empty string.",
    });
  }

  // Validate completed if provided
  if (completed !== undefined && typeof completed !== "boolean") {
    return res.status(400).json({
      success: false,
      error: "Completed must be a boolean value.",
    });
  }

  // Update the todo
  const existingTodo = todos[todoIndex];
  const updatedTodo = {
    ...existingTodo,
    title: title !== undefined ? title.trim() : existingTodo.title,
    completed: completed !== undefined ? completed : existingTodo.completed,
  };

  todos[todoIndex] = updatedTodo;

  res.json({
    success: true,
    message: "Todo updated successfully.",
    data: updatedTodo,
  });
});

// DELETE /api/todos/:id - Delete a todo
app.delete("/api/todos/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);

  // Validate ID is a number
  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      error: "Invalid ID format. ID must be a number.",
    });
  }

  const todoIndex = findTodoIndexById(id);

  if (todoIndex === -1) {
    return res.status(404).json({
      success: false,
      error: `Todo with ID ${id} not found.`,
    });
  }

  // Remove the todo
  const deletedTodo = todos.splice(todoIndex, 1)[0];

  res.json({
    success: true,
    message: "Todo deleted successfully.",
    data: deletedTodo,
  });
});

// ============================================
// ERROR HANDLING
// ============================================

// Handle 404 for undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Route ${req.method} ${req.path} not found.`,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err);
  res.status(500).json({
    success: false,
    error: "Internal server error.",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend is running on http://localhost:${PORT}`);
});
