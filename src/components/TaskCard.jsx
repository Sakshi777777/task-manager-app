function TaskCard({ task, onToggle, onEdit, onDelete }) {
  return (
    <div className="bg-gray-800 p-3 rounded-lg flex justify-between items-center">
      <span
        onClick={() => onToggle(task.id)}
        className={
          "cursor-pointer flex-1 " +
          (task.completed ? "line-through text-gray-500" : "")
        }
      >
        {task.text}

        <div className="text-sm text-gray-400 mt-1">{task.priority}</div>

        {task.dueDate && (
          <div className="text-sm text-gray-400 mt-1">Due: {task.dueDate}</div>
        )}
      </span>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onEdit(task.id)}
          className="bg-yellow-500 px-3 py-1 rounded hover:bg-yellow-600 transition"
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(task.id)}
          className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
