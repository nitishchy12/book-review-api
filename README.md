# Online Book Review API (Final Project)

This is a Node.js & Express.js server-side application for an **Online Book Review** system.

It supports:

- Retrieving all books available in the bookshop
- Searching books by **ISBN**, **author**, or **title**
- Retrieving reviews for a specific book
- Registering a new user
- Logging in as a user (using **JWT** and **session** authentication)
- Adding or modifying a book review (only for logged-in users)
- Deleting a book review (only your own review, and only if logged-in)
- Asynchronous operations using **Axios** with **async/await** and **Promises**

> This project is designed to match the requirements of a typical final project in a Node.js & Express.js backend course.

---

## 1. Install Dependencies

In your terminal, inside the project folder:

```bash
npm install
```

This will install:

- express
- express-session
- jsonwebtoken
- axios
- cors

---

## 2. Start the Server

```bash
npm start
```

By default, the server runs at:

```text
http://localhost:3000
```

---

## 3. Main API Endpoints

### Public Endpoints

- `GET /`  
  Basic welcome route showing available endpoints.

- `GET /books`  
  Retrieve a list of **all books**.

- `GET /books/isbn/:isbn`  
  Get the details of a book by its ISBN.

- `GET /books/author/:author`  
  Get all books by a specific author.

- `GET /books/title/:title`  
  Search for books by title (partial match).

- `GET /books/review/:isbn`  
  Get all reviews for a specific book.

---

### Authentication Endpoints

- `POST /register`  
  Register a new user.  
  **Body JSON example:**
  ```json
  {
    "username": "nitish",
    "password": "test123"
  }
  ```

- `POST /login`  
  Log in as a user and receive a **JWT token**.  
  **Body JSON:**
  ```json
  {
    "username": "nitish",
    "password": "test123"
  }
  ```

  The response will contain:
  ```json
  {
    "message": "Login successful",
    "token": "..."
  }
  ```

  Use this token in the `Authorization` header for protected routes:
  ```http
  Authorization: Bearer <token>
  ```

---

### Protected Review Endpoints (JWT required)

- `POST /review/:isbn`  
  Add or update your review for a book.

  **Headers:**
  ```http
  Authorization: Bearer <token>
  ```

  **Body JSON:**
  ```json
  {
    "review": "Very helpful book for learning Node.js!"
  }
  ```

- `DELETE /review/:isbn`  
  Delete **your own** review for a book.

  **Headers:**
  ```http
  Authorization: Bearer <token>
  ```

---

## 4. Async / Await and Promises with Axios (Part E)

The following endpoints use **Axios** inside the Node.js server to call its own API asynchronously. They demonstrate using **async/await** and **Promises** for CRUD-style operations.

- `GET /async/books` – uses **async/await** with Axios to fetch all books  
- `GET /async/isbn/:isbn` – uses **Promises** with Axios to fetch book by ISBN  
- `GET /async/author/:author` – uses **async/await** to fetch books by author  
- `GET /async/title/:title` – uses **Promises** to fetch books by title  

You can test these routes using **Postman** exactly like any other GET endpoints.

---

## 5. Testing with Postman

1. **Open Postman**
2. Create a new collection named `Book Review API`.
3. Add requests for:
   - `GET http://localhost:3000/books`
   - `GET http://localhost:3000/books/isbn/9780001`
   - `GET http://localhost:3000/books/author/John Doe`
   - `GET http://localhost:3000/books/title/node`
   - `POST http://localhost:3000/register`
   - `POST http://localhost:3000/login`
   - `POST http://localhost:3000/review/9780001`
   - `DELETE http://localhost:3000/review/9780001`
4. For protected endpoints, set the `Authorization` header with the JWT token:
   - **Key**: `Authorization`
   - **Value**: `Bearer <your_token_here>`

---

## 6. Notes

- This project uses **in-memory storage** for books and users (no database).  
  Every time you restart the server, data resets to the default values.
- For a real-world application, you would connect this to a database (MongoDB, MySQL, PostgreSQL, etc.).

---

Happy coding and all the best for your final project submission! 🚀
