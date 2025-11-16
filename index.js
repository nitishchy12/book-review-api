const express = require("express");
const session = require("express-session");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const axios = require("axios");
const books = require("./books");

const app = express();
const PORT = process.env.PORT || 3000;

// Secret key for JWT
const JWT_SECRET = "super_secret_key_change_me";

// In-memory user store (for demo purposes only)
let users = [
  {
    username: "demoUser",
    password: "demo123"
  }
];

// Middleware
app.use(express.json());
app.use(
  session({
    secret: "session_secret_change_me",
    resave: false,
    saveUninitialized: true,
  })
);
app.use(cors());

// Helper: check if user exists
const isValidUser = (username) => {
  return users.some((user) => user.username === username);
};

const authenticateUser = (username, password) => {
  return users.some(
    (user) => user.username === username && user.password === password
  );
};

// JWT authentication middleware
const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({ message: "Authorization header missing" });
  }

  const token = authHeader.split(" ")[1]; // Bearer <token>
  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  jwt.verify(token, JWT_SECRET, (err, userData) => {
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }
    req.user = userData;
    next();
  });
};

// Simple welcome route
app.get("/", (req, res) => {
  res.json({
    message: "Online Book Review API is running",
    endpoints: {
      listBooks: "GET /books",
      getByISBN: "GET /books/isbn/:isbn",
      getByAuthor: "GET /books/author/:author",
      getByTitle: "GET /books/title/:title",
      getReviews: "GET /books/review/:isbn",
      register: "POST /register",
      login: "POST /login",
      addOrUpdateReview: "POST /review/:isbn (auth required)",
      deleteReview: "DELETE /review/:isbn (auth required)",
      asyncExamples: "GET /async/books, /async/isbn/:isbn, /async/author/:author, /async/title/:title"
    },
  });
});

// ---------------------
// AUTHENTICATION ROUTES
// ---------------------

// Register new user
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "Username and password are required" });
  }

  if (isValidUser(username)) {
    return res.status(400).json({ message: "User already exists" });
  }

  users.push({ username, password });
  return res.status(201).json({ message: "User registered successfully" });
});

// Login route - creates JWT and session entry
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!authenticateUser(username, password)) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  const accessToken = jwt.sign({ username }, JWT_SECRET, {
    expiresIn: "1h",
  });

  // Save to session as well
  req.session.authorization = {
    accessToken,
    username,
  };

  return res.json({
    message: "Login successful",
    token: accessToken,
  });
});

// ---------------------
// PUBLIC BOOK ROUTES
// ---------------------

// Get all books
app.get("/books", (req, res) => {
  return res.json(books);
});

// Get book by ISBN
app.get("/books/isbn/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const book = books[isbn];

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  return res.json(book);
});

// Get books by author
app.get("/books/author/:author", (req, res) => {
  const author = req.params.author.toLowerCase();
  const filteredBooks = Object.values(books).filter(
    (book) => book.author.toLowerCase() === author
  );

  if (!filteredBooks.length) {
    return res.status(404).json({ message: "No books found for this author" });
  }

  return res.json(filteredBooks);
});

// Get books by title
app.get("/books/title/:title", (req, res) => {
  const title = req.params.title.toLowerCase();
  const filteredBooks = Object.values(books).filter(
    (book) => book.title.toLowerCase().includes(title)
  );

  if (!filteredBooks.length) {
    return res.status(404).json({ message: "No books found for this title" });
  }

  return res.json(filteredBooks);
});

// Get reviews for a book
app.get("/books/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const book = books[isbn];

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  return res.json({ isbn: isbn, reviews: book.reviews || {} });
});

// ---------------------
// PROTECTED REVIEW ROUTES
// ---------------------

// Add or modify a review for a book (logged-in user only)
app.post("/review/:isbn", authenticateJWT, (req, res) => {
  const isbn = req.params.isbn;
  const { review } = req.body;
  const username = req.user.username;

  if (!review) {
    return res.status(400).json({ message: "Review text is required" });
  }

  const book = books[isbn];
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (!book.reviews) {
    book.reviews = {};
  }

  book.reviews[username] = review;
  return res.json({
    message: "Review added/updated successfully",
    reviews: book.reviews,
  });
});

// Delete a review for a book (logged-in user only, delete own review)
app.delete("/review/:isbn", authenticateJWT, (req, res) => {
  const isbn = req.params.isbn;
  const username = req.user.username;

  const book = books[isbn];
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (!book.reviews || !book.reviews[username]) {
    return res
      .status(404)
      .json({ message: "No review found for this user on this book" });
  }

  delete book.reviews[username];
  return res.json({
    message: "Review deleted successfully",
    reviews: book.reviews,
  });
});

// ---------------------
// ASYNC / AWAIT WITH AXIOS EXAMPLES
// Demonstrating CRUD-style operations using asynchronous calls
// Note: These routes internally call the API itself via Axios
// ---------------------

// Retrieve all books using async/await + Axios (READ)
app.get("/async/books", async (req, res) => {
  try {
    const response = await axios.get(`http://localhost:${PORT}/books`);
    return res.json({
      source: "axios",
      data: response.data,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error fetching books via axios" });
  }
});

// Retrieve book by ISBN using Promises + Axios (READ)
app.get("/async/isbn/:isbn", (req, res) => {
  const isbn = req.params.isbn;

  axios
    .get(`http://localhost:${PORT}/books/isbn/${isbn}`)
    .then((response) => {
      res.json({
        source: "axios",
        data: response.data,
      });
    })
    .catch((err) => {
      const status = err.response?.status || 500;
      res.status(status).json({
        message: "Error fetching book by ISBN via axios",
      });
    });
});

// Search by author using async/await (READ)
app.get("/async/author/:author", async (req, res) => {
  const author = req.params.author;
  try {
    const response = await axios.get(
      `http://localhost:${PORT}/books/author/${encodeURIComponent(author)}`
    );
    return res.json({
      source: "axios",
      data: response.data,
    });
  } catch (err) {
    const status = err.response?.status || 500;
    return res.status(status).json({
      message: "Error fetching books by author via axios",
    });
  }
});

// Search by title using Promises (READ)
app.get("/async/title/:title", (req, res) => {
  const title = req.params.title;

  axios
    .get(
      `http://localhost:${PORT}/books/title/${encodeURIComponent(title)}`
    )
    .then((response) => {
      res.json({
        source: "axios",
        data: response.data,
      });
    })
    .catch((err) => {
      const status = err.response?.status || 500;
      res.status(status).json({
        message: "Error fetching books by title via axios",
      });
    });
});

// Start server
app.listen(PORT, () => {
  console.log(`Online Book Review API is running on http://localhost:${PORT}`);
});
