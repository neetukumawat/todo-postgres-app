const { Todo } = require("../models");

// Create Todo
exports.createTodo = async (req, res) => {
  try {
    const { title, description, completed } = req.body;

    const todo = await Todo.create({
      title,
      description,
      completed: completed || false
    });

    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all Todos
exports.getTodos = async (req, res) => {
  try {
    const todos = await Todo.findAll();
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Todo
exports.updateTodo = async (req, res) => {
    try {
      const todo = await Todo.findByPk(req.params.id);
  
      if (!todo) return res.status(404).json({ message: "Todo not found" });
  
      await todo.update(req.body);
  
      res.json(todo);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  
// Delete Todo
exports.deleteTodo = async (req, res) => {
    try {
      const todo = await Todo.findByPk(req.params.id);
  
      if (!todo) return res.status(404).json({ message: "Todo not found" });
  
      await todo.destroy();
  
      res.json({ message: "Todo deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };