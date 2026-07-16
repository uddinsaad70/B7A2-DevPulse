# 🚼 DevPulse — Internal Tech Issue & Feature Tracker

DevPulse is a collaborative backend platform for software teams to report bugs, suggest features, and coordinate resolutions. It provides secure authentication, role-based permissions, and a full issue-tracking workflow built with raw SQL on PostgreSQL.

---

## 🔗 Live URL

**Live API:** `https://your-deployment-url.vercel.app` _(update after deployment)_

**Base URL for endpoints:** `https://your-deployment-url.vercel.app/api`

---

## ✨ Features

- **JWT Authentication** — Secure signup and login with hashed passwords (bcrypt).
- **Role-Based Authorization** — Two roles (`contributor`, `maintainer`) with distinct permissions enforced at both the route and resource level.
- **Issue Management** — Create, read, update, and delete issues (bug reports or feature requests).
- **Sorting & Filtering** — List issues sorted by newest/oldest and filtered by type or status.
- **Reporter Details Without JOINs** — Related reporter data fetched via separate batched queries (no SQL JOINs).
- **Input Validation** — Field-level validation for all inputs, returning clear error messages.
- **Centralized Error Handling** — A global error handler and consistent response structure across the API.
- **Modular Architecture** — Cleanly separated modules, config, middleware, and utilities.

---

## 🛠️ Tech Stack

| Technology       | Purpose                                                            |
| ---------------- | ------------------------------------------------------------------ |
| **Node.js**      | JavaScript runtime                                                 |
| **TypeScript**   | Type-safe development (strict mode, no `any`)                      |
| **Express.js**   | Web framework with modular routers                                 |
| **PostgreSQL**   | Relational database (via NeonDB)                                   |
| **pg**           | Native PostgreSQL driver (raw SQL only, no ORMs or query builders) |
| **bcryptjs**     | Password hashing                                                   |
| **jsonwebtoken** | JWT generation and verification                                    |
| **tsup**         | Bundling TypeScript for production                                 |
| **Vercel**       | Deployment platform                                                |

---

## 📁 Project Structure

```
src/
├── config/            # Environment configuration loader
├── db/                # PostgreSQL pool and table initialization
├── middleware/        # auth, globalErrorHandler, logger
├── modules/
│   ├── auth/          # Registration & login (interface, service, controller, route, validation)
│   └── issue/         # Issue CRUD (interface, service, controller, route, validation)
├── types/             # Shared types and role constants
├── utils/             # sendResponse, AppError helpers
├── app.ts             # Express app setup
├── server.ts          # Server entry point
└── index.d.ts         # Express Request type augmentation
```

---

## ⚙️ Setup & Installation

### Prerequisites

- Node.js (v24.x or higher)
- A PostgreSQL database (e.g., a free NeonDB instance)

### Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/devpulse.git
   cd devpulse
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the project root (see `.env.example`):

   ```bash
   PORT=5000
   DATABASE_URL=your_neondb_connection_string
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES_IN=1d
   BCRYPT_SALT_ROUNDS=10
   ```

4. **Run in development**

   ```bash
   npm run dev
   ```

   The server starts on `http://localhost:5000` and automatically creates the `users` and `issues` tables.

5. **Build for production**
   ```bash
   npm run build
   npm start
   ```

---

## 🗄️ Database Schema

### `users`

| Field        | Type               | Notes                                                           |
| ------------ | ------------------ | --------------------------------------------------------------- |
| `id`         | SERIAL PRIMARY KEY | Auto-incrementing identifier                                    |
| `name`       | VARCHAR(255)       | Required                                                        |
| `email`      | VARCHAR(255)       | Required, unique                                                |
| `password`   | TEXT               | Required, hashed, never returned in responses                   |
| `role`       | VARCHAR(20)        | Defaults to `contributor`; either `contributor` or `maintainer` |
| `created_at` | TIMESTAMP          | Auto-set on insert                                              |
| `updated_at` | TIMESTAMP          | Auto-set on update                                              |

### `issues`

| Field         | Type               | Notes                                                                    |
| ------------- | ------------------ | ------------------------------------------------------------------------ |
| `id`          | SERIAL PRIMARY KEY | Auto-incrementing identifier                                             |
| `title`       | VARCHAR(150)       | Required, max 150 characters                                             |
| `description` | TEXT               | Required, min 20 characters (validated in app logic)                     |
| `type`        | VARCHAR(20)        | Either `bug` or `feature_request`                                        |
| `status`      | VARCHAR(20)        | Defaults to `open`; one of `open`, `in_progress`, `resolved`             |
| `reporter_id` | INT                | References the reporting user (validated in app logic, no FK constraint) |
| `created_at`  | TIMESTAMP          | Auto-set on insert                                                       |
| `updated_at`  | TIMESTAMP          | Auto-set on update                                                       |

---

## 🌐 API Endpoints

### Authentication

| Method | Endpoint           | Access | Description                    |
| ------ | ------------------ | ------ | ------------------------------ |
| `POST` | `/api/auth/signup` | Public | Register a new user            |
| `POST` | `/api/auth/login`  | Public | Authenticate and receive a JWT |

### Issues

| Method   | Endpoint          | Access                                          | Description                                                      |
| -------- | ----------------- | ----------------------------------------------- | ---------------------------------------------------------------- |
| `POST`   | `/api/issues`     | contributor, maintainer                         | Create a new issue                                               |
| `GET`    | `/api/issues`     | Public                                          | List all issues (supports `sort`, `type`, `status` query params) |
| `GET`    | `/api/issues/:id` | Public                                          | Get a single issue by ID                                         |
| `PATCH`  | `/api/issues/:id` | maintainer (any) / contributor (own, open only) | Update an issue                                                  |
| `DELETE` | `/api/issues/:id` | maintainer only                                 | Delete an issue                                                  |

### Query Parameters (Get All Issues)

| Param    | Values                            | Default  |
| -------- | --------------------------------- | -------- |
| `sort`   | `newest`, `oldest`                | `newest` |
| `type`   | `bug`, `feature_request`          | (none)   |
| `status` | `open`, `in_progress`, `resolved` | (none)   |

**Authentication:** Protected endpoints require a JWT in the `Authorization` header:

```
Authorization: <JWT_TOKEN>
```

---

## 📦 Response Format

**Success:**

```json
{
  "success": true,
  "message": "Operation description",
  "data": {}
}
```

**Error:**

```json
{
  "success": false,
  "message": "Error description",
  "errors": "Error details"
}
```

---

## 🔐 Roles & Permissions

| Action                       | contributor | maintainer |
| ---------------------------- | ----------- | ---------- |
| Register & log in            | ✅          | ✅         |
| Create issues                | ✅          | ✅         |
| View all issues              | ✅          | ✅         |
| Update own issue (if `open`) | ✅          | ✅         |
| Update any issue             | ❌          | ✅         |
| Delete any issue             | ❌          | ✅         |

---

## 👤 Author

Built as a backend assignment demonstrating modular architecture, raw SQL, and secure JWT-based authentication.
