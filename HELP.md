# 📘 LeaderCode - Complete Project & Architectural Reference Guide (`HELP.md`)

Welcome to the **LeaderCode** comprehensive guide! This document is designed to give you a complete, step-by-step understanding of the entire codebase, its architecture, data models, creation steps, and exact file reference guide. 

Whether you want to learn how the project works, debug an issue, or add new features, this document serves as your single source of truth.

---

## 🎯 Executive Summary & Architecture Overview

**LeaderCode** is a minimalist, Notion-inspired coding analytics and preparation platform for developers tracking their LeetCode progress, problem notes, daily goals, and revision schedules.

### 🏗️ Tech Stack Breakdown

- **Frontend**: React 19, Vite, React Router v7, Axios, Lucide-React icons, Custom Notion CSS design system.
- **Backend**: Node.js, Express.js (v5), MongoDB Atlas with Mongoose (v9), JSON Web Tokens (JWT), BcryptJS.
- **External Integration**: Official LeetCode GraphQL API (`https://leetcode.com/graphql`) for real-time profile stats.

### 🔄 End-to-End Data Flow

```mermaid
sequenceDiagram
    autonumber
    participant UI as React Frontend (Vite)
    participant Axios as Axios Interceptor (api.js)
    participant Express as Express Backend (app.js / server.js)
    participant Auth as Auth Middleware (authMiddleware.js)
    participant Ctrl as Controllers
    participant DB as MongoDB Atlas (Mongoose)
    participant LC as LeetCode GraphQL API

    UI->>Axios: User triggers action (e.g. Sync LeetCode / Create Note)
    Axios->>Express: HTTP Request to `/api/...` + Bearer JWT Token
    Express->>Auth: Pass request through `authMiddleware`
    Auth->>DB: Verify JWT token & fetch user (`req.user`)
    Auth->>Ctrl: Call target controller function
    alt LeetCode Sync Request
        Ctrl->>LC: Send GraphQL POST query for username
        LC-->>Ctrl: Return ranking, reputation & solved counts
    end
    Ctrl->>DB: Perform Mongoose CRUD query (Create/Read/Update/Delete)
    DB-->>Ctrl: Return updated document
    Ctrl-->>UI: Return JSON Response (`{ success: true, ... }`)
    UI-->>UI: Update local state / React Context
```

---

## 📂 Complete File Sitemap

```text
Project-Leadercode/
├── HELP.md                             # 👈 YOU ARE HERE (Full Project Guide)
├── README.md                           # Quickstart README
├── FUTURE_SCOPE.md                     # Planned upcoming features
├── docs/                               # Architecture PRDs & documentation
│   ├── LeaderCode_PRD_v1.0.md
│   ├── LeaderCode_Complete_PRD_v1.0.pdf
│   └── FUTURE_SCOPE.md
├── backend/                            # Express + Node.js Backend Server
│   ├── package.json                    # Backend dependencies & npm scripts
│   ├── package-lock.json
│   ├── .env                            # Environment variables (PORT, MONGO_URI, JWT_SECRET)
│   └── src/
│       ├── server.js                   # Server entrypoint & HTTP listener
│       ├── app.js                      # Express application, CORS & route configuration
│       ├── config/
│       │   └── db.js                   # Mongoose MongoDB connection & DNS override logic
│       ├── middleware/
│       │   └── authMiddleware.js       # JWT validation & user attachment middleware
│       ├── services/
│       │   └── leetcodeService.js      # Axios GraphQL service for LeetCode API
│       ├── models/
│       │   ├── User.js                 # User schema (auth, leetcodeStats, inline bookmarks)
│       │   ├── Note.js                 # Note schema (user ref, title, content, tags, problemUrl)
│       │   ├── Bookmark.js             # Bookmark schema (user ref, problemId, difficulty, url)
│       │   ├── Goal.js                 # Goal schema (targetCount, completedCount, deadline, status)
│       │   └── Revision.js             # Revision schema (scheduledDate, isCompleted, notes)
│       ├── routes/
│       │   ├── userRoutes.js           # /api/users routes (register, login, profile)
│       │   ├── leetcodeRoutes.js       # /api/leetcode routes (sync)
│       │   ├── noteRoutes.js           # /api/notes routes (CRUD)
│       │   ├── bookmarkRoutes.js       # /api/bookmarks routes (CRUD)
│       │   ├── goalRoutes.js           # /api/goals routes (CRUD)
│       │   ├── revisionRoutes.js       # /api/revisions routes (CRUD)
│       │   └── problemRoutes.js        # /api/problems routes
│       └── controllers/
│           ├── userController.js       # User auth & profile logic
│           ├── leetcodeController.js   # LeetCode GraphQL syncing controller
│           ├── noteController.js       # Notes CRUD handler
│           ├── bookmarkController.js   # Bookmark CRUD handler
│           ├── goalController.js       # Goals CRUD handler
│           ├── revisionController.js   # Revisions CRUD handler
│           └── problemController.js   # Alternative inline bookmark handler
└── frontend/                           # React 19 + Vite Frontend App
    ├── package.json                    # Frontend dependencies & npm scripts
    ├── package-lock.json
    ├── vite.config.js                  # Vite dev server configuration & /api proxy
    ├── index.html                      # HTML entrypoint & Google Fonts import
    └── src/
        ├── main.jsx                    # React DOM root render
        ├── App.jsx                     # React Router routes setup
        ├── index.css                   # Core Notion design system styling & CSS variables
        ├── App.css                     # Global reset & helper layout styles
        ├── services/
        │   └── api.js                  # Axios instance with request interceptor for JWT
        ├── context/
        │   └── AuthContext.jsx         # Global user state & auth methods (login, register, logout)
        ├── components/
        │   ├── Layout.jsx              # App shell layout (sidebar, navigation, user badge)
        │   └── ProtectedRoute.jsx      # Guard component for unauthenticated redirection
        └── pages/
            ├── Landing.jsx             # Public landing page with hero section & feature cards
            ├── Login.jsx               # User login form
            ├── Register.jsx            # User registration form
            ├── Dashboard.jsx           # Main stats overview & sync widget
            ├── Notes.jsx               # Problem notes manager (Create, Edit, Delete, Filter)
            ├── Bookmarks.jsx           # Saved problem bookmarks list
            ├── Goals.jsx               # Daily/Weekly target progress tracker
            ├── Revisions.jsx           # Spaced revision planner calendar/list
            ├── Profile.jsx             # Profile settings & LeetCode username setup
            └── NotFound.jsx            # 404 Error page
```

---

## 🛠️ Step-by-Step Creation Guide of the Project

If you want to recreate this project from scratch or understand how it was constructed step-by-step, follow this sequence:

### Phase 1: Initialize Project Structure & Backend Setup
1. Create root directory `Project-Leadercode`.
2. Inside `backend/`, initialize Node project: `npm init -y`.
3. Set `"type": "commonjs"` in `backend/package.json`.
4. Install backend dependencies:
   ```bash
   npm install express mongoose dotenv cors jsonwebtoken bcryptjs axios
   npm install --save-dev nodemon
   ```
5. Configure `backend/package.json` scripts:
   - `"dev": "nodemon src/server.js"`
   - `"start": "node src/server.js"`

### Phase 2: Backend Configuration & Database (`config/db.js`, `.env`)
1. Create `.env` file with `PORT`, `MONGO_URI`, and `JWT_SECRET`.
2. Create `backend/src/config/db.js` using Mongoose to connect to MongoDB Atlas with custom DNS server override (`dns.setServers(['8.8.8.8', '1.1.1.1'])`) for connection reliability.

### Phase 3: Define Database Models (`models/`)
1. **`User.js`**: Stores account details (`name`, `email`, `password`), `leetcodeUsername`, `leetcodeStats` (`totalSolved`, `easySolved`, `mediumSolved`, `hardSolved`, `ranking`, `reputation`, `avatar`), and `timestamps`.
2. **`Note.js`**: Stores problem study notes (`title`, `content`, `tags`, `problemUrl`, `user` reference).
3. **`Bookmark.js`**: Stores saved problems (`problemId`, `title`, `difficulty`, `url`, `user` reference).
4. **`Goal.js`**: Stores target goals (`title`, `targetCount`, `completedCount`, `deadline`, `status`, `user` reference).
5. **`Revision.js`**: Stores planned problem revisions (`problemTitle`, `problemUrl`, `difficulty`, `scheduledDate`, `isCompleted`, `notes`, `user` reference).

### Phase 4: Authentication & Services (`middleware/`, `services/`)
1. **`authMiddleware.js`**: Intercepts requests, reads `Authorization: Bearer <token>`, verifies JWT secret, fetches user from database (excluding password), and attaches `req.user`.
2. **`leetcodeService.js`**: Formulates a GraphQL query to `https://leetcode.com/graphql` fetching `matchedUser(username)` stats via Axios POST.

### Phase 5: Controllers & Routes (`controllers/`, `routes/`)
1. Build `userController.js` & `userRoutes.js`: User registration (password hashing with bcrypt), login (token generation), profile get/update.
2. Build `leetcodeController.js` & `leetcodeRoutes.js`: Endpoint to trigger GraphQL sync and persist updated stats to `User`.
3. Build CRUD controllers & routes for `Note`, `Bookmark`, `Goal`, and `Revision`.
4. Assemble Express application in `app.js` and start server listener in `server.js`.

### Phase 6: Initialize Frontend with Vite & React (`frontend/`)
1. Create React Vite app: `npx create-vite@latest frontend --template react`.
2. Install frontend dependencies:
   ```bash
   npm install react-router-dom axios lucide-react
   ```
3. Configure `vite.config.js` with port `5173` and backend proxy `/api -> http://localhost:5000`.

### Phase 7: Frontend Services, State, & Navigation Architecture
1. **`services/api.js`**: Configures Axios instance with `baseURL: '/api'` and request interceptor to attach `localStorage.getItem('leadercode_token')`.
2. **`context/AuthContext.jsx`**: Provides `user`, `loading`, `login()`, `register()`, `logout()`, `updateUser()` globally via React Context.
3. **`components/ProtectedRoute.jsx`**: Redirects unauthenticated users to `/login`.
4. **`components/Layout.jsx`**: Provides Notion-styled sidebar navigation (`Dashboard`, `Notes`, `Bookmarks`, `Goals`, `Revisions`, `Profile`) and header layout.
5. **`index.css`**: Defines CSS design tokens (`--bg-primary`, `--bg-secondary`, `--accent`, `--border-color`, `--text-primary`), typography (Inter font), card styles, badges, and smooth transitions.

### Phase 8: Pages & Feature Integration
1. **`Landing.jsx`**: Hero section with features showcase.
2. **`Login.jsx` & `Register.jsx`**: Authentication forms tied to `AuthContext`.
3. **`Dashboard.jsx`**: Stats overview (Easy/Medium/Hard progress bars, ranking badge, live sync button, quick access notes/goals).
4. **`Notes.jsx`**: Modal & inline editor for problem notes with search & tag filtering.
5. **`Bookmarks.jsx`**: Grid list of bookmarked questions with difficulty tags and direct LeetCode links.
6. **`Goals.jsx`**: Daily/weekly goal progress bars with completion toggles.
7. **`Revisions.jsx`**: Revision schedule tracker with status filters.
8. **`Profile.jsx`**: Form to update name, email, and set LeetCode username.

---

## 🔍 Detailed File Reference & Modification Guide

### 📄 Backend Files

#### 1. [`backend/.env`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/.env)
- **Role**: Stores environment secret variables.
- **Variables**:
  - `PORT`: HTTP port (default `5000`).
  - `MONGO_URI`: MongoDB connection string.
  - `JWT_SECRET`: Secret key used to sign and verify JWT authorization tokens.
- **How to update**: If changing database or JWT keys, update this file and restart the server.

#### 2. [`backend/src/server.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/server.js)
- **Role**: Server entrypoint script.
- **What it does**: Loads `.env`, triggers `connectDB()`, and starts `app.listen(PORT)`.
- **How to update**: Modify if introducing WebSocket servers (e.g., Socket.io) or HTTPS listeners.

#### 3. [`backend/src/app.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/app.js)
- **Role**: Express application setup.
- **What it does**: Configures `cors()`, `express.json()`, and mounts route paths (`/api/users`, `/api/leetcode`, `/api/notes`, `/api/bookmarks`, `/api/goals`, `/api/revisions`).
- **How to update**: If adding a new feature route (e.g., `/api/analytics`), import the route handler and mount it here with `app.use()`.

#### 4. [`backend/src/config/db.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/config/db.js)
- **Role**: MongoDB Database connection configuration.
- **What it does**: Overrides DNS servers to Google (`8.8.8.8`) for reliable resolution, then calls `mongoose.connect()`.
- **How to update**: Adjust connection options or DNS settings if connecting to different MongoDB instances.

#### 5. [`backend/src/middleware/authMiddleware.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/middleware/authMiddleware.js)
- **Role**: Authentication guard middleware.
- **What it does**: Reads `req.headers.authorization`, verifies token using `JWT_SECRET`, fetches user via `User.findById()`, and assigns `req.user`. Returns `401 Unauthorized` if invalid.
- **How to update**: Add role-based checks (e.g., admin access) or refresh token logic here.

#### 6. [`backend/src/services/leetcodeService.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/services/leetcodeService.js)
- **Role**: External GraphQL client for LeetCode.
- **What it does**: Posts a GraphQL query (`getUserProfileQuery`) to `https://leetcode.com/graphql` to fetch avatar, ranking, reputation, and `acSubmissionNum` array.
- **How to update**: If fetching extra LeetCode metrics (like contest rating or submission calendar), add new fields to the GraphQL query string here.

#### 7. [`backend/src/models/User.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/models/User.js)
- **Role**: Mongoose User model schema.
- **Data fields**: `name`, `email` (unique), `password` (hashed), `leetcodeUsername`, `leetcodeStats` (`ranking`, `reputation`, `avatar`, `totalSolved`, `easySolved`, `mediumSolved`, `hardSolved`), `bookmarks` (inline array).
- **How to update**: Add new user preference fields or notification settings here.

#### 8. [`backend/src/models/Note.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/models/Note.js)
- **Role**: Mongoose Note model schema.
- **Data fields**: `user` (ObjectId ref User), `title`, `content`, `tags` (Array of Strings), `problemUrl`, `timestamps`.
- **How to update**: Add markdown support flags, code snippets, or rating attributes.

#### 9. [`backend/src/models/Bookmark.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/models/Bookmark.js)
- **Role**: Mongoose Bookmark model schema.
- **Data fields**: `user` (ObjectId ref User), `problemId`, `title`, `difficulty` (`Easy`, `Medium`, `Hard`), `url`, `timestamps`.
- **How to update**: Add custom folder/category support for bookmarks.

#### 10. [`backend/src/models/Goal.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/models/Goal.js)
- **Role**: Mongoose Goal model schema.
- **Data fields**: `user` (ObjectId ref User), `title`, `targetCount`, `completedCount`, `deadline` (Date), `status` (`Pending`, `In Progress`, `Completed`), `timestamps`.
- **How to update**: Add recurrence rules (e.g. daily, weekly reset).

#### 11. [`backend/src/models/Revision.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/models/Revision.js)
- **Role**: Mongoose Revision model schema.
- **Data fields**: `user` (ObjectId ref User), `problemTitle`, `problemUrl`, `difficulty`, `scheduledDate`, `isCompleted` (Boolean), `notes`, `timestamps`.
- **How to update**: Add spaced repetition algorithm intervals (e.g., 1 day, 3 days, 7 days, 30 days).

#### 12. [`backend/src/controllers/userController.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/controllers/userController.js)
- **Role**: Authentication controller.
- **Exported Methods**:
  - `registerUser`: Validates input, hashes password, saves User, signs JWT.
  - `loginUser`: Compares bcrypt password hash, signs JWT.
  - `getProfile`: Returns `req.user`.
  - `updateProfile`: Updates user's `name`, `email`, and `leetcodeUsername`.

#### 13. [`backend/src/controllers/leetcodeController.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/controllers/leetcodeController.js)
- **Role**: LeetCode sync controller.
- **Exported Methods**:
  - `syncLeetCodeProfile`: Invokes `fetchLeetCodeProfile()`, updates `user.leetcodeStats`, and saves to MongoDB.

#### 14. [`backend/src/controllers/noteController.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/controllers/noteController.js)
- **Exported Methods**: `createNote`, `getNotes`, `updateNote`, `deleteNote`. Handles CRUD operations scoped strictly to `req.user._id`.

#### 15. [`backend/src/controllers/bookmarkController.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/controllers/bookmarkController.js)
- **Exported Methods**: `addBookmark`, `getBookmarks`, `deleteBookmark`. Ensures duplicate bookmarks are prevented.

#### 16. [`backend/src/controllers/goalController.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/controllers/goalController.js)
- **Exported Methods**: `createGoal`, `getGoals`, `updateGoal`, `deleteGoal`. Auto-completes goal status when `completedCount >= targetCount`.

#### 17. [`backend/src/controllers/revisionController.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/controllers/revisionController.js)
- **Exported Methods**: `createRevision`, `getRevisions`, `updateRevision`, `deleteRevision`. Returns items sorted by `scheduledDate`.

---

### 💻 Frontend Files

#### 1. [`frontend/vite.config.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/frontend/vite.config.js)
- **Role**: Vite build tool configuration.
- **What it does**: Configures React plugin and dev server proxy (`/api -> http://localhost:5000`).
- **How to update**: If changing backend port or adding path aliases (e.g. `@/components`), update here.

#### 2. [`frontend/src/services/api.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/frontend/src/services/api.js)
- **Role**: Centralized Axios API instance.
- **What it does**: Sets `baseURL: '/api'` and adds a request interceptor that automatically attaches `Authorization: Bearer <token>` from `localStorage.getItem('leadercode_token')`.
- **How to update**: Add response interceptors for global error handling (e.g. auto logout on 401).

#### 3. [`frontend/src/context/AuthContext.jsx`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/frontend/src/context/AuthContext.jsx)
- **Role**: Global state for user authentication.
- **What it does**: Loads user session on mount via `/api/users/profile`, manages `login()`, `register()`, `logout()`, and `updateUser()`.
- **How to update**: Add global notification/toast states or theme toggles here.

#### 4. [`frontend/src/components/ProtectedRoute.jsx`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/frontend/src/components/ProtectedRoute.jsx)
- **Role**: Route authentication guard component.
- **What it does**: Displays loading spinner while session initializes, redirects to `/login` if `user` is null, otherwise renders child routes.

#### 5. [`frontend/src/components/Layout.jsx`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/frontend/src/components/Layout.jsx)
- **Role**: Application sidebar navigation layout.
- **What it does**: Renders logo badge, active sidebar links (`NavLink`), user avatar, email badge, logout button, and `<Outlet />` for nested page content.
- **How to update**: Add new sidebar menu items or dark mode switches here.

#### 6. [`frontend/src/App.jsx`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/frontend/src/App.jsx)
- **Role**: Primary application router definition.
- **What it does**: Defines public routes (`/`, `/login`, `/register`) and protected routes wrapped in `<Layout />` (`/dashboard`, `/notes`, `/bookmarks`, `/goals`, `/revisions`, `/profile`).

#### 7. [`frontend/src/index.css`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/frontend/src/index.css)
- **Role**: Main CSS stylesheet containing the Notion-inspired design tokens.
- **What it does**: Defines colors, card layouts, sidebar dimensions, button states, modal overlays, progress bars, and typography.

#### 8. [`frontend/src/pages/Dashboard.jsx`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/frontend/src/pages/Dashboard.jsx)
- **Role**: Main user dashboard page.
- **Features**: Displays user statistics, easy/medium/hard breakdown progress bars, live LeetCode sync button, recent notes, and active goals.

#### 9. [`frontend/src/pages/Notes.jsx`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/frontend/src/pages/Notes.jsx)
- **Role**: Problem Notes management page.
- **Features**: Search bar, tag filter buttons, Create/Edit modal, markdown-styled note view, and delete confirmation.

#### 10. [`frontend/src/pages/Bookmarks.jsx`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/frontend/src/pages/Bookmarks.jsx)
- **Role**: Problem Bookmarks manager page.
- **Features**: Add bookmark form modal, difficulty badges (Easy: green, Medium: orange, Hard: red), direct LeetCode link buttons, and remove bookmark action.

#### 11. [`frontend/src/pages/Goals.jsx`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/frontend/src/pages/Goals.jsx)
- **Role**: Daily/Weekly target tracker page.
- **Features**: Create goal modal with target count and deadline date picker, quick increment `+1` button, auto-complete progress bar, and status filtering.

#### 12. [`frontend/src/pages/Revisions.jsx`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/frontend/src/pages/Revisions.jsx)
- **Role**: Spaced revision planner page.
- **Features**: Schedule problem revision date, mark as completed toggle, overdue alert highlights, and notes modal.

#### 13. [`frontend/src/pages/Profile.jsx`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/frontend/src/pages/Profile.jsx)
- **Role**: User settings and profile page.
- **Features**: Form to edit account name, email, set LeetCode username, and view current synced stats.

---

## ⚡ Developer Quickstart & Common Modification Scenarios

### How to Run the Project locally

1. **Start Backend Server**:
   ```bash
   cd backend
   npm run dev
   ```
   *(Backend listens on http://localhost:5000)*

2. **Start Frontend App**:
   ```bash
   cd frontend
   npm run dev
   ```
   *(Frontend runs on http://localhost:5173)*

---

### How to Implement Common Changes

#### Scenario 1: Adding a New Field to Notes (e.g. `codeSnippet`)
1. **Update Model**: Open [`backend/src/models/Note.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/models/Note.js) and add `codeSnippet: { type: String, default: "" }`.
2. **Update Controller**: Open [`backend/src/controllers/noteController.js`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/backend/src/controllers/noteController.js), accept `codeSnippet` in `createNote` and `updateNote`.
3. **Update UI**: Open [`frontend/src/pages/Notes.jsx`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/frontend/src/pages/Notes.jsx) and add a textarea field for `codeSnippet` in the create/edit modal.

#### Scenario 2: Adding a New Page/Route to Frontend
1. **Create Page Component**: Create `frontend/src/pages/Analytics.jsx`.
2. **Register Route**: Open [`frontend/src/App.jsx`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/frontend/src/App.jsx), import `Analytics`, and add `<Route path="/analytics" element={<Analytics />} />` inside the protected route layout.
3. **Add Navigation Link**: Open [`frontend/src/components/Layout.jsx`](file:///c:/Users/shash/Desktop/Project-Leadercode%20-%20Copy/frontend/src/components/Layout.jsx) and add `{ label: 'Analytics', path: '/analytics', icon: BarChart3 }` to `navItems`.

---

## 📝 Document Versioning & Maintenance

- **Document Version**: 1.0.0
- **Last Updated**: October 2026
- **Status**: Complete & Verified with active repository codebase.
