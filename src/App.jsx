import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import AddTask from "./pages/AddTask";
import TaskDetails from "./pages/TaskDetails";
import CompletedTasks from "./pages/CompletedTasks";
import Login from "./pages/Login";

function App() {

  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("authentication-system-tasks")) || [
        { id: 1, title: "React Assignment", description: "Complete React Assignment", priority: "High", category: "Academic", due: "28 Aug 2026", raisedAt: "2026-08-01T09:00", status: "Pending" },
        { id: 2, title: "Study Computer Vision", description: "Study Computer Vision", priority: "Medium", category: "Personal", due: "30 Aug 2026", raisedAt: "2026-08-02T10:30", status: "Pending" },
      ]
    } catch {
      return []
    }
  });

  useEffect(() => {
    localStorage.setItem("authentication-system-tasks", JSON.stringify(tasks))
  }, [tasks])

  function addTask(task) {
    setTasks([
      ...tasks,
      {
        ...task,
        id: Date.now(),
        status: "Pending",
        raisedAt: new Date().toISOString()
      }
    ]);
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  function completeTask(id) {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, status: "Completed" }
          : task
      )
    );
  }

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><Dashboard tasks={tasks} /></ProtectedRoute>} />

        <Route
          path="/tasks"
          element={
            <ProtectedRoute>
              <Tasks
                tasks={tasks}
                deleteTask={deleteTask}
                completeTask={completeTask}
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-task"
          element={<ProtectedRoute><AddTask addTask={addTask} /></ProtectedRoute>}
        />

        <Route
          path="/tasks/:id"
          element={<ProtectedRoute><TaskDetails tasks={tasks} /></ProtectedRoute>}
        />

        <Route
          path="/completed"
          element={<ProtectedRoute><CompletedTasks tasks={tasks} /></ProtectedRoute>}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;