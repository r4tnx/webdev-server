import mongoose from "mongoose";
import TodosDao from "./dao";

const READY_STATES = ["disconnected", "connected", "connecting", "disconnecting"];

export default function Lab6(app) {
  const dao = TodosDao();

  const status = (req, res) => {
    const readyState = mongoose.connection.readyState;
    const connected = readyState === 1;
    const configured = Boolean(process.env.DATABASE_CONNECTION_STRING);
    res.json({
      mongo: connected,
      connected,
      configured,
      readyState,
      state: READY_STATES[readyState] ?? "unknown",
      database: mongoose.connection.name ?? null,
      databaseConnectionString: configured
        ? "configured"
        : "DATABASE_CONNECTION_STRING not set",
    });
  };

  const findAllTodos = async (req, res) => {
    const { completed } = req.query;
    if (completed !== undefined) {
      res.json(await dao.findTodosByCompleted(completed === "true"));
      return;
    }
    res.json(await dao.findAllTodos());
  };

  const findTodoById = async (req, res) => {
    const todo = await dao.findTodoById(req.params.todoId);
    if (!todo) {
      res.status(404).json({ message: `Todo ${req.params.todoId} not found` });
      return;
    }
    res.json(todo);
  };

  const createTodo = async (req, res) => {
    const todo = await dao.createTodo(req.body);
    res.json(todo);
  };

  const updateTodo = async (req, res) => {
    const { todoId } = req.params;
    await dao.updateTodo(todoId, req.body);
    const todo = await dao.findTodoById(todoId);
    if (!todo) {
      res.status(404).json({ message: `Todo ${todoId} not found` });
      return;
    }
    res.json(todo);
  };

  const deleteTodo = async (req, res) => {
    const result = await dao.deleteTodo(req.params.todoId);
    if (result.deletedCount === 0) {
      res.status(404).json({ message: `Todo ${req.params.todoId} not found` });
      return;
    }
    res.sendStatus(200);
  };

  app.get("/lab6/status", status);
  app.get("/lab6/todos", findAllTodos);
  app.post("/lab6/todos", createTodo);
  app.get("/lab6/todos/:todoId", findTodoById);
  app.put("/lab6/todos/:todoId", updateTodo);
  app.delete("/lab6/todos/:todoId", deleteTodo);
}
