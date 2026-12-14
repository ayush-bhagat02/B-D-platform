function Sidebar({ selectedCategory, setSelectedCategory }) {
  const categories = [
    "All Posts",
    "WebDev",
    "JavaScript",
    "React",
    "Backend",
    "Career"
  ];

  return (
    <aside className="sidebar">
      <h3>Explore</h3>

      {categories.map((category) => (
        <button
          key={category}
          className={`category-btn ${
            selectedCategory === category ? "active" : ""
          }`}
          onClick={() => setSelectedCategory(category)}
        >
          {category}
        </button>
      ))}
    </aside>
  );
}

export default Sidebar;