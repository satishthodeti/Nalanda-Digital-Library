Got it 👍 (I won’t use emojis). Here’s a **professional-level README** version of your file, rewritten clean and formal without emojis:

---

# Nalanda Library Management System (Backend)

A scalable backend service for managing library operations, built with **Node.js**, **Express.js**, **MongoDB (Mongoose)**, and **GraphQL (Apollo Server)**. It provides both RESTful and GraphQL APIs to handle authentication, book management, borrowing workflows, and reporting.

---

## Features

* User authentication and authorization (Admin & Member roles)
* Book catalog management (CRUD operations for admins)
* Borrow and return workflow with tracking
* Reports for most borrowed books, active members, and availability status
* Dual API support: **REST** and **GraphQL**
* Secure JWT-based authentication
* Extensible and modular codebase with linting and formatting support

---

## Project Setup

### Prerequisites

* Node.js (LTS version recommended)
* MongoDB (local or cloud instance, e.g., MongoDB Atlas)

### Installation

1. Clone the repository:

   ```bash
   git clone <repo-url>
   cd nalanda-library-backend
   ```
2. Create a `.env` file in the project root and configure required environment variables:

   ```env
   PORT=4000
   MONGODB_URI=mongodb://localhost:27017/nalanda
   JWT_SECRET=yourSecretKey
   JWT_ISSUER=nalanda-backend
   JWT_AUDIENCE=nalanda-users
   ```
3. Install dependencies:

   ```bash
   npm install
   ```
4. Start the development server:

   ```bash
   npm run dev
   ```

---

## REST API Endpoints

### Authentication

* `POST /api/auth/register` – Register new user
* `POST /api/auth/login` – Authenticate user

### Books

* `GET /api/books` – List all books
* `POST /api/books` – Add a new book (**admin only**)
* `PUT /api/books/:id` – Update book details (**admin only**)
* `DELETE /api/books/:id` – Delete a book (**admin only**)

### Borrowing

* `POST /api/borrow/:bookId` – Borrow a book (**member**)
* `POST /api/borrow/return/:bookId` – Return a borrowed book
* `GET /api/borrow/history` – View borrowing history

### Reports (Admin)

* `GET /api/reports/most-borrowed`
* `GET /api/reports/active-members`
* `GET /api/reports/book-availability`

---

## GraphQL API

### Endpoint

`/graphql`

### Queries

* `books` – Fetch all books
* `book(id)` – Fetch a single book by ID
* `borrowHistory` – Retrieve borrowing history
* `reports { mostBorrowed activeMembers bookAvailability }` – Library reports

### Mutations

* `register` – Register a new user
* `login` – Authenticate user
* `addBook` – Add a new book (**admin**)
* `updateBook` – Update book details (**admin**)
* `deleteBook` – Delete a book (**admin**)
* `borrowBook` – Borrow a book
* `returnBook` – Return a borrowed book

### GraphQL
![alt text](./images/image.png)
### Swagger UI
![alt text](./images/image-1.png)
![alt text](./images/image-2.png)