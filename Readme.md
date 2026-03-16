# Team Task Manager API

A RESTful API built with **Node.js, Express, and MongoDB** that allows teams to manage tasks with authentication and authorization.
This project was developed as a backend screening assignment for **Collabzz**.

---

## Features

* User registration and login with **JWT authentication**
* Secure password hashing using **bcrypt**
* Protected task routes using **JWT middleware**
* Full **CRUD operations** for tasks
* **Pagination** and **search** support for tasks
* **Status filtering** (`todo`, `in-progress`, `done`)
* Input validation using **Joi**
* Authorization checks (users can only update/delete their own tasks)

---

## Tech Stack

* **Node.js**
* **Express.js**
* **MongoDB**
* **Mongoose**
* **JSON Web Token (JWT)**
* **bcrypt**
* **Joi**

---

## Project Setup

### 1. Clone the repository

```
git clone https://github.com/arjunprajapat923/assignments.git
cd assignments
```

### 2. Install dependencies

```
npm install
```

### 3. Create a `.env` file in the root directory

Add the following environment variables:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/myDatabase
JWT_SECRET=supersecretjwtkey123
JWT_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=10
```

### 4. Start the server

```
node server.js
```

The server will run at:

```
http://localhost:5000
```

---

## API Endpoints

### Authentication

Register a new user

```
POST /auth/register
```

Login user and receive JWT token

```
POST /auth/login
```

---

### Task Management

Create a new task

```
POST /api/tasks
```

Get all tasks (supports pagination, filtering, search)

```
GET /api/tasks
```

Get a single task by ID

```
GET /api/tasks/:id
```

Update a task

```
PUT /api/tasks/:id
```

Delete a task

```
DELETE /api/tasks/:id
```

---

## Example Task Status Values

```
todo
in-progress
done
```

---

## Example Query Parameters

Pagination

```
GET /api/tasks?page=1&limit=10
```

Filter by status

```
GET /api/tasks?status=todo
```

Search tasks by title

```
GET /api/tasks?search=backend
```

---

## Notes

* All task routes require a valid **JWT token** in the request header.

Example header:

```
Authorization: Bearer <your_token_here>
```

* Users can only **update or delete tasks they created**.

---

## Future Improvements

* Role-based access (Admin users)
* Task sorting
* API deployment (Render/Railway)
* Rate limiting and improved security

---

## Author

**Arjun Prajapati**

Backend Developer | MERN Stack
