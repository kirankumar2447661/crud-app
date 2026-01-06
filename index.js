const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

let tasks = [];
let idCounter = 1;

// Create Task
app.post("/createTask", (req, res) => {
    
  const { title , dueDate } = req.body;

  if (!title || !dueDate) {
    return res.status(400).json({ message: "Task title and due date are required" });
  }
  const newTask = { id: idCounter++, title, dueDate };
  tasks.push(newTask);
  res.status(201).json({ message: "Task created successfully", task: newTask });
});

// get all Tasks
app.get("/getAllTasks", (req, res) => {
  res.json(tasks);
});

// Update Task
app.put("/updateTasks/:id", (req, res) => {
  const { id } = req.params;
  const { title, dueDate } = req.body;
  const task = tasks.find(t => t.id === parseInt(id));
  if (!task)
    { 
        return res.status(404).json({ message: "Task not found" });
    }
  if (title) 
    {
        task.title = title;
    }
  if (dueDate) {
    task.dueDate = dueDate;
  }
  res.json({ message: "Task updated successfully", task });
});

// Delete Task
app.delete("/deleteTasks/:id", (req, res) => {
  const { id } = req.params;
  const taskIndex = tasks.findIndex(t => t.id === parseInt(id));
  if (taskIndex === -1) return res.status(404).json({ message: "Task not found" });
  tasks.splice(taskIndex, 1);
  res.json({ message: "Task deleted successfully" });
});


module.exports = app;


if (require.main === module) {
  app.listen(3000, () => console.log("Server running on http://localhost:3000"));
}
