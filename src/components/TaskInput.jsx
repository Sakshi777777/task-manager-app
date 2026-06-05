function TaskInput({
  task,
  dueDate,
  priority,
  onTaskChange,
  onDueDateChange,
  onPriorityChange,
  onKeyDown,
  onAddTask,
}) {
  return (
    <div className="flex flex-col gap-2 mb-5">
      <input
        type="text"
        placeholder="Enter task..."
        value={task}
        onChange={onTaskChange}
        onKeyDown={onKeyDown}
        className="flex-1 p-3 rounded-lg text-black outline-none"
      />

      <input
        type="date"
        placeholder="Due date"
        value={dueDate}
        onChange={onDueDateChange}
        className="p-3 rounded-lg text-black outline-none"
      />

      <select
        value={priority}
        onChange={onPriorityChange}
        className="p-3 rounded-lg text-black outline-none"
      >
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <button
        type="button"
        onClick={onAddTask}
        className="bg-blue-500 px-5 rounded-lg hover:bg-blue-600 transition"
      >
        Add
      </button>
    </div>
  );
}

export default TaskInput;
