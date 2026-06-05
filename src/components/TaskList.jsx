import TaskCard from "./TaskCard";

function TaskList({ tasks, search, filter, onToggle, onEdit, onDelete }) {
  const filteredTasks = tasks.filter((t) => {
    const matchesSearch = t.text.toLowerCase().includes(search.toLowerCase());

    if (filter === "completed") {
      return matchesSearch && t.completed;
    }

    if (filter === "pending") {
      return matchesSearch && !t.completed;
    }

    return matchesSearch;
  });

  if (filteredTasks.length === 0) {
    return <div className="text-center text-gray-500 py-10">No Tasks Added</div>;
  }

  return (
    <div className="space-y-3">
      {filteredTasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TaskList;
