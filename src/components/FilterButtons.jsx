function FilterButtons({ filter, onFilterChange }) {
  return (
    <div className="flex gap-2 mb-5">
      <button
        type="button"
        onClick={() => onFilterChange("all")}
        className={`px-4 py-2 rounded ${
          filter === "all" ? "bg-blue-500" : "bg-gray-700"
        }`}
      >
        All
      </button>

      <button
        type="button"
        onClick={() => onFilterChange("completed")}
        className={`px-4 py-2 rounded ${
          filter === "completed" ? "bg-green-500" : "bg-gray-700"
        }`}
      >
        Completed
      </button>

      <button
        type="button"
        onClick={() => onFilterChange("pending")}
        className={`px-4 py-2 rounded ${
          filter === "pending" ? "bg-yellow-500 text-black" : "bg-gray-700"
        }`}
      >
        Pending
      </button>
    </div>
  );
}

export default FilterButtons;
