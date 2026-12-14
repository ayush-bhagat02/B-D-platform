function Navbar({ search, setSearch }) {
  return (
    <nav className="navbar">
      <h2 className="logo">DevDash.</h2>

      <input
        type="text"
        placeholder="Search articles..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="nav-actions">
        <button className="write-btn">
          + Write Post
        </button>

        <button className="profile-btn">A</button>
      </div>
    </nav>
  );
}

export default Navbar;