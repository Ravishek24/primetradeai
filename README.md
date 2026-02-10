## PrimeTrade Task API & Frontend

This project contains:

- **Backend**: Node.js + Express + MongoDB + JWT auth + role-based access + task CRUD.
- **Frontend**: Next.js + Tailwind CSS single-page dashboard to exercise the APIs.

### 1. Backend (API)

- **Tech**: Node.js, Express, MongoDB (via Mongoose), JWT, bcrypt, Swagger.
- **Main file**: `src/server.js`
- **Base URL**: `http://localhost:4000`
- **API base path**: `/api/v1`

#### 1.1. Setup

1. Create `.env` from the example:

```bash
cp .env.example .env
```

2. Adjust values if needed:

- `MONGODB_URI` – Mongo connection string
- `JWT_SECRET` – strong random secret
- `PORT` – defaults to `4000`

3. Install dependencies (backend root):

```bash
npm install
```

4. Run the API:

```bash
npm run dev
```

#### 1.2. Auth Endpoints

All paths are prefixed with `/api/v1`.

- **POST** `/auth/register`
  - Body: `{ "name", "email", "password" }`
  - On success: `{ token, user }`
- **POST** `/auth/login`
  - Body: `{ "email", "password" }`
  - On success: `{ token, user }`
- **GET** `/auth/me`
  - Headers: `Authorization: Bearer <JWT>`
  - Returns current user profile.

New users default to role `user`. You can promote a user to `admin` directly in MongoDB for testing role-based routes.

#### 1.3. Task Endpoints

All require a valid JWT via `Authorization: Bearer <token>`.

- **GET** `/tasks`
  - **user**: returns only their tasks.
  - **admin**: returns all tasks.
- **POST** `/tasks`
  - Body: `{ "title": string, "description"?: string, "status"?: "pending" | "in_progress" | "completed" }`
- **PATCH** `/tasks/:id`
  - Only owner or admin can update.
- **DELETE** `/tasks/:id`
  - Only owner or admin can delete.
- **DELETE** `/tasks` (no `:id`)
  - Requires role `admin`; deletes all tasks.

#### 1.4. Validation & Error Handling

- Uses `express-validator` on auth and task creation/update.
- Centralized error handler sends JSON: `{ "message": string }` or `{ "errors": [...] }`.
- 401 for unauthenticated, 403 for forbidden, 404 for not found, 400 for validation issues.

#### 1.5. API Documentation (Swagger)

- Swagger UI: `http://localhost:4000/api-docs`
- Global security scheme configured for **Bearer JWT**.
- You can import this base URL and endpoints into Postman if you prefer a collection-based workflow.

---

### 2. Frontend (Next.js + Tailwind)

- Location: `frontend/`
- Tech: Next.js (App Router), React, Tailwind CSS, Axios.
- Purpose: minimal but polished UI to drive and test the API flows.

#### 2.1. Setup

1. Install dependencies:

```bash
cd frontend
npm install
```

2. Run the dev server:

```bash
npm run dev
```

- Frontend will be on `http://localhost:3000`.
- Make sure the backend (`http://localhost:4000`) is running.

#### 2.2. Screens & Flows

- `/` – Landing page with CTAs to register or log in.
- `/register` – Registration form:
  - Calls `POST /api/v1/auth/register`
  - On success stores JWT + user in `localStorage` and redirects to `/dashboard`.
- `/login` – Login form:
  - Calls `POST /api/v1/auth/login`
  - On success stores JWT + user and redirects to `/dashboard`.
- `/dashboard` – Protected dashboard:
  - On load:
    - Reads JWT/user from local storage.
    - Calls `GET /api/v1/auth/me` and `GET /api/v1/tasks`.
  - Allows:
    - Creating tasks (`POST /tasks`)
    - Toggling status (`PATCH /tasks/:id`)
    - Deleting tasks (`DELETE /tasks/:id`)
  - Surfaces API errors and success messages inline.

Auth state is managed via a simple React context (`AuthProvider`) and stored in `localStorage`. JWT is attached as `Authorization: Bearer <token>` on all task and `me` calls.

---

### 3. Security & Scalability Notes

- **Security**:
  - Passwords hashed with **bcrypt**.
  - JWTs signed with `HS256` using `JWT_SECRET`.
  - Protected routes require `Authorization: Bearer <token>`.
  - Basic hardening via `helmet` and `express-mongo-sanitize`.
  - Input validation with `express-validator`.
  - CORS restricted to `http://localhost:3000` by default.

- **Scalability**:
  - Clear separation of concerns: `config/`, `models/`, `routes/`, `middleware/`.
  - API versioned under `/api/v1` so `/api/v2` can be introduced without breaking clients.
  - MongoDB schema-based models via Mongoose make it easy to add new entities (e.g., products, notes).
  - Stateless JWT auth makes horizontal scaling straightforward (behind a load balancer).
  - For high traffic you can add:
    - **Caching** (e.g., Redis) for frequently accessed data and session blacklisting.
    - **Centralized logging** (e.g., Winston + ELK) and metrics.
    - **Docker** and container orchestration (Kubernetes) for deployment.
    - **Rate limiting** middleware to protect against abuse.

---

### 4. Quick Start (Both Apps)

1. **Backend**:

```bash
cd d:/primetrade
cp .env.example .env   # then edit values
npm install
npm run dev
```

2. **Frontend**:

```bash
cd d:/primetrade/frontend
npm install
npm run dev
```

3. Open:

- Frontend UI: `http://localhost:3000`
- API docs: `http://localhost:4000/api-docs`
- Health check: `http://localhost:4000/health`

