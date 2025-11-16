// In-memory books database
// Each book is stored by ISBN as key

let books = {
  "9780001": {
    isbn: "9780001",
    title: "Node.js for Beginners",
    author: "John Doe",
    description: "An introductory guide to building back-end applications with Node.js and Express.",
    reviews: {
      "demoUser": "Very clear explanations and good examples!"
    }
  },
  "9780002": {
    isbn: "9780002",
    title: "Mastering Express.js",
    author: "Jane Smith",
    description: "Deep dive into Express.js middleware, routing, and RESTful APIs.",
    reviews: {}
  },
  "9780003": {
    isbn: "9780003",
    title: "Modern JavaScript",
    author: "Alex Johnson",
    description: "A complete guide to modern JavaScript features and patterns.",
    reviews: {}
  },
  "9780004": {
    isbn: "9780004",
    title: "Async Programming in JS",
    author: "Mary Williams",
    description: "Promises, async/await, and asynchronous patterns in JavaScript.",
    reviews: {}
  }
};

module.exports = books;
