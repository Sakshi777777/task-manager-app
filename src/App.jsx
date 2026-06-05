import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import TaskInput from "./components/TaskInput";
import SearchBar from "./components/SearchBar";
import FilterButtons from "./components/FilterButtons";
import TaskList from "./components/TaskList";

function App() {
  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(true);
  const [tasks, setTasks] = useState(() => {
    if (typeof window === "undefined") return [];

    try {
      const savedTasks = localStorage.getItem("tasks");
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    const trimmedTask = task.trim();
    if (!trimmedTask) return;

    const newTask = {
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now().toString(),
      text: trimmedTask,
      completed: false,
      priority,
      dueDate,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setTask("");
    setDueDate("");
    setPriority("Medium");
  };

  const deleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  const editTask = (id) => {
    const taskToEdit = tasks.find((t) => t.id === id);
    if (!taskToEdit) return;

    const updatedText = prompt("Edit Task", taskToEdit.text);

    if (updatedText && updatedText.trim()) {
      setTasks((prevTasks) =>
        prevTasks.map((t) =>
          t.id === id ? { ...t, text: updatedText.trim() } : t
        )
      );
    }
  };

  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-5 ${
        darkMode ? "bg-black text-white" : "bg-gray-200 text-black"
      }`}
    >
      <div
        className={`w-full max-w-md p-6 rounded-2xl shadow-2xl ${
          darkMode ? "bg-gray-900" : "bg-white"
        }`}
      >
        <Navbar darkMode={darkMode} onToggleDarkMode={() => setDarkMode((prev) => !prev)} />

        <h1 className="text-3xl font-bold text-center mb-2">Task Manager 🚀</h1>

        <p className="text-center text-gray-400 mb-5">Total Tasks: {tasks.length}</p>

        <TaskInput
          task={task}
          dueDate={dueDate}
          priority={priority}
          onTaskChange={(e) => setTask(e.target.value)}
          onDueDateChange={(e) => setDueDate(e.target.value)}
          onPriorityChange={(e) => setPriority(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              addTask();
            }
          }}
          onAddTask={addTask}
        />

        <SearchBar search={search} onSearchChange={(e) => setSearch(e.target.value)} />

        <FilterButtons filter={filter} onFilterChange={setFilter} />

        <TaskList
          tasks={tasks}
          search={search}
          filter={filter}
          onToggle={toggleTask}
          onEdit={editTask}
          onDelete={deleteTask}
        />
      </div>
    </div>
  );
}

export default App;

