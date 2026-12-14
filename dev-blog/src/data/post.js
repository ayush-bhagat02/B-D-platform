const post = [
  {
    id: "1",
    title: "Why Component State Should Stay Close to Where It Is Used",
    excerpt: "Lifting state too high causes unnecessary re-renders. Here is a practical rule of thumb in React.",
    content: "In React applications, keeping state local until two or more components truly need to share it makes your code easier to read and debug.\n\nStart with local useState, lift state only when siblings or parent-child flows need it, and reach for context or external stores when prop drilling becomes painful.",
    author: "Aarav Sharma",
    tags: ["React", "Frontend"],
    createdAt: "2026-12-10",
    likes: 14,
    comments: []
  },
  {
    id: "2",
    title: "Understanding HTTP Status Codes Beyond 200 and 404",
    excerpt: "201, 204, 400, 401, 403, and 409 tell a much clearer story when building REST APIs.",
    content: "Good APIs communicate intent clearly through HTTP status codes.\n\nUse 201 when a new resource is created, 400 for invalid input, 401 when authentication is missing, and 403 when the user is authenticated but not allowed to perform the action.",
    author: "Rohan Verma",
    tags: ["WebDev", "Backend"],
    createdAt: "2026-12-12",
    likes: 22,
    comments: []
  }
];

export default post;