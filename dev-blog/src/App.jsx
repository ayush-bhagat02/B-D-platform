import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/SideBar";
import PostCard from "./components/PostCard";
import Article from "./pages/Article";

import posts from "./data/post";
import "./App.css";

function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All Posts");

  const filteredPosts = posts.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.author.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All Posts" ||
      item.tags.includes(selectedCategory);

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Navbar search={search} setSearch={setSearch} />

      <div className="layout">
        <Sidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <main className="feed">
          <h1>Discover Stories</h1>
          <p className="subtitle">
            Ideas, knowledge and stories from developers.
          </p>

          <p>{filteredPosts.length} articles found</p>

          {filteredPosts.length > 0 ? (
            filteredPosts.map((item) => (
              <PostCard key={item.id} item={item} />
            ))
          ) : (
            <p>No articles found.</p>
          )}
        </main>
      </div>
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/post/:id" element={<Article />} />
    </Routes>
  );
}

export default App;