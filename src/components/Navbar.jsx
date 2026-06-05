function Navbar({ darkMode, onToggleDarkMode }) {
  return (
    <div className="flex justify-end mb-4">
      <button
        type="button"
        onClick={onToggleDarkMode}
        className="bg-blue-500 px-4 py-2 rounded-lg"
      >
        {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
      </button>
    </div>
  );
}

export default Navbar;
