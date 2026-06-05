function SearchBar({ search, onSearchChange }) {
  return (
    <div className="mb-5">
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={onSearchChange}
        className="w-full p-3 mb-5 rounded-lg text-black outline-none"
      />
    </div>
  );
}

export default SearchBar;
