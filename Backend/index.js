import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

// ✅ MongoDB Connection
mongoose
  .connect("mongodb+srv://affansiddiqu804_db_user:nDjnxFG8dZ16qkRL@todo-cluster0.jfxnhy3.mongodb.net/todoDB?retryWrites=true&w=majority")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// ✅ Schema & Model
const todoSchema = new mongoose.Schema({
  task: String,
});

const Todo = mongoose.model("Todo", todoSchema);

// ✅ Routes
app.get("/todos", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/todos", async (req, res) => {
  try {
    console.log("📩 Request Body:", req.body); // 👈 ye line add karo
    const newTodo = new Todo({ task: req.body.task });
    await newTodo.save();
    res.json(newTodo);
  } catch (err) {
    console.error("❌ POST /todos Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ Server
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
app.post("/todos", async (req, res) => {
  try {
    const todo = new Todo({ text: req.body.text });
    const saved = await todo.save();
    res.json(saved);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/todos/:id", async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Todo deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
