# API Endpoints Documentation

This document provides a comprehensive overview of all API endpoints available in this project, including their methods, URLs, and explanations.

---

## Authentication

- **POST** `/api/users/token/`
  - Login endpoint. Takes `email` and `password`, returns a JWT access token.

- **POST** `/api/users/decode-token/`
  - Takes a JWT access or refresh token and returns all its claims (decoded content).

---

## User Management

- **POST** `/api/users/create/`
  - Create a new user (admin only). Required fields: `username`, `password`, `email`, `role`.

- **GET** `/api/users/me/`
  - Get the currently authenticated user's details.

- **GET** `/api/users/list/`
  - List all users (admin only). Returns all users with all fields.

- **GET** `/api/users/students/`
  - List all students. For admin and teacher: returns all students.

- **PUT** `/api/users/students/<id>/`
  - Update a student (admin only). Requires `username`, `email`, and `role`.

- **DELETE** `/api/users/students/<id>/`
  - Delete a student (admin only).

---

## Game (Memory Game)

- **GET** `/api/games/`
  - List all games. Returns a list of all memory games, each with its pairs (text/image).

- **POST** `/api/games/`
  - Create a new game. Requires `title` and a list of `pairs` (each with `text` and `image_url`).

- **GET** `/api/games/<id>/`
  - Retrieve a specific game by its ID, including all its pairs.

- **PUT** `/api/games/<id>/`
  - Update a specific game by its ID. Can update `title` and `pairs`.

- **DELETE** `/api/games/<id>/`
  - Delete a specific game by its ID.

---

## Story

- **GET** `/api/stories/`
  - List all stories. Each story has `title`, `content`, and `level`.

- **POST** `/api/stories/`
  - Create a new story. Requires `title`, `content`, and `level` (integer).

- **GET** `/api/stories/<id>/`
  - Retrieve a specific story by its ID.

- **PUT** `/api/stories/<id>/`
  - Update a specific story by its ID.

- **DELETE** `/api/stories/<id>/`
  - Delete a specific story by its ID.

---

## Spelling Words

- **GET** `/api/spelling-words/`
  - List all spelling words. Each word has `term` and `description`.

- **POST** `/api/spelling-words/`
  - Create a new spelling word. Requires `term` and `description`.

- **GET** `/api/spelling-words/<id>/`
  - Retrieve a specific spelling word by its ID.

- **PUT** `/api/spelling-words/<id>/`
  - Update a specific spelling word by its ID.

- **DELETE** `/api/spelling-words/<id>/`
  - Delete a specific spelling word by its ID.

---

## Progress

- **GET** `/api/all-students-progress/`
  - Get the progress of all students (as a list and as a global average). Only accessible by admin and teacher.

- **GET** `/api/progress/<student_id>/`
  - Get the progress of a student (as a percentage). Only accessible by the student, or an admin/teacher.

---

## Summary Table

| Endpoint                                 | Method | Description                                                        |
|------------------------------------------|--------|--------------------------------------------------------------------|
| `/api/users/token/`                      | POST   | Login (returns JWT access token)                                   |
| `/api/users/decode-token/`               | POST   | Decode a JWT token and return all claims                           |
| `/api/users/create/`                     | POST   | Create a new user (admin only)                                     |
| `/api/users/me/`                         | GET    | Get current user details                                           |
| `/api/users/list/`                       | GET    | List all users (admin only)                                        |
| `/api/users/students/`                   | GET    | List all students (admin, teacher)                                 |
| `/api/users/students/<id>/`              | PUT    | Update a student (admin only)                                      |
| `/api/users/students/<id>/`              | DELETE | Delete a student (admin only)                                      |
| `/api/games/`                            | GET    | List all games                                                     |
| `/api/games/`                            | POST   | Create a new game                                                  |
| `/api/games/<id>/`                       | GET    | Retrieve a specific game                                           |
| `/api/games/<id>/`                       | PUT    | Update a specific game                                             |
| `/api/games/<id>/`                       | DELETE | Delete a specific game                                             |
| `/api/stories/`                          | GET    | List all stories                                                   |
| `/api/stories/`                          | POST   | Create a new story                                                 |
| `/api/stories/<id>/`                     | GET    | Retrieve a specific story                                          |
| `/api/stories/<id>/`                     | PUT    | Update a specific story                                            |
| `/api/stories/<id>/`                     | DELETE | Delete a specific story                                            |
| `/api/spelling-words/`                   | GET    | List all spelling words                                            |
| `/api/spelling-words/`                   | POST   | Create a new spelling word                                         |
| `/api/spelling-words/<id>/`              | GET    | Retrieve a specific spelling word                                  |
| `/api/spelling-words/<id>/`              | PUT    | Update a specific spelling word                                    |
| `/api/spelling-words/<id>/`              | DELETE | Delete a specific spelling word                                    |
| `/api/all-students-progress/`            | GET    | Get all students' progress and the global average (admin/teacher)  |
| `/api/progress/<student_id>/`            | GET    | Get a student's progress (admin, the student, or teacher only)     |

---

## Secure Game Token (Encryption)

- For all endpoints requiring a `game_token` (e.g., /api/progress/submit/), the token is an encrypted version of the game_id using Fernet symmetric encryption.
- The backend and frontend must share the same Fernet key:

  **Shared Fernet Key:**
  ```
  GG4sKYGVxtqtqk-EHmukWJxo5-CMVY-E4Jw9j5aL508=
  ```

- **How to generate a game_token (example in Python):**
  ```python
  from cryptography.fernet import Fernet
  key = 'GG4sKYGVxtqtqk-EHmukWJxo5-CMVY-E4Jw9j5aL508='
  f = Fernet(key.encode())
  token = f.encrypt(b'3').decode()  # for game_id = 3
  print(token)
  ```

- **How to generate a game_token (example in JavaScript with fernet.js):**
  ```js
  const fernet = require('fernet');
  const secret = new fernet.Secret('GG4sKYGVxtqtqk-EHmukWJxo5-CMVY-E4Jw9j5aL508=');
  const token = new fernet.Token({ secret, time: Date.now() }).encode('3');
  console.log(token);
  ```

- The backend will decrypt the token using the same key to retrieve the original game_id. 