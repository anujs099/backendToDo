const Todo = require("../models/Todo.model");

exports.getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.user.userId }).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      count: todos.length,
      todos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.createTodo = async (req, res) => {
  try {
    const { todo } = req.body;

    const newTodo = await Todo.create({
      todo,
      userId: req.user.userId,
    });

    res.status(201).json({
      success: true,
      todo: newTodo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { todo, completed } = req.body;

    let todoItem = await Todo.findById(id);

    if (!todoItem) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    if (todoItem.userId.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this todo",
      });
    }


    todoItem = await Todo.findByIdAndUpdate(
      id,
      { todo, completed, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      todo: todoItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findById(id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    if (todo.userId.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this todo",
      });
    }

    await Todo.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Todo deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
