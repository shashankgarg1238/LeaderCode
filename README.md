# LeaderCode - Coding Analytics & Prep Platform

LeaderCode is a minimalist, Notion-inspired coding analytics and study platform for LeetCode users. It helps students and job seekers track coding progress, organize problem notes, maintain revision schedules, set daily goals, and get academic & programming help from **Mentor AI**.

## 🚀 Technologies Used

- **Frontend**: React 19, Vite, React Router v7, Axios, Lucide Icons, React Markdown (`remark-gfm`, `rehype-highlight`, `highlight.js`), Vanilla CSS (Notion theme)
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT, BcryptJS, Axios
- **Integrations**: Live LeetCode GraphQL API statistics sync & Google Gemini API (**Mentor AI**)

---

## ✨ Key Features

- **Dashboard & LeetCode Sync**: Track total, Easy, Medium, and Hard problems solved directly from your LeetCode handle.
- **Notes, Bookmarks, Goals & Revisions**: Organize problem notes, bookmark problems, manage study goals, and schedule revisions.
- **Mentor AI**: ChatGPT-style study and programming assistant powered by Google Gemini, featuring Markdown & syntax-highlighted code blocks, suggested prompt cards, persistent conversation history in MongoDB, and JWT-protected user isolation.

---

## 📂 Project Structure

```text
Project-Leadercode/
├── backend/
│   ├── src/
│   │   ├── config/          # Database connection setup
│   │   ├── controllers/     # Express controllers (User, Notes, Bookmarks, Goals, Revisions, LeetCode, Mentor)
│   │   ├── middleware/      # JWT auth middleware
│   │   ├── models/          # Mongoose schemas (User, Note, Bookmark, Goal, Revision, Conversation)
│   │   ├── routes/          # Express route definitions (including /api/mentor)
│   │   ├── services/        # LeetCode GraphQL & Mentor AI (Google Gemini) services
│   │   └── app.js           # Main Express application configuration
│   └── .env                 # Environment variables
├── frontend/
│   ├── public/
│   │   └── favicon.svg      # LeaderCode SVG logo
│   ├── src/
│   │   ├── components/      # Navigation Layout & Protected Routes
│   │   ├── context/         # AuthContext state management
│   │   ├── pages/           # Application pages (Landing, Login, Register, Dashboard, Notes, MentorAI, etc.)
│   │   ├── services/        # Axios API service module
│   │   ├── App.jsx          # React Router setup
│   │   └── index.css        # Notion-inspired CSS styles
```

---

## ⚙️ Environment Variables (`backend/.env`)

Create a `backend/.env` file with the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_google_gemini_api_key
GEMINI_MODEL=gemini-flash-latest
```

---

## ⚡ How to Run locally

### 1. Start Backend Server
```bash
cd backend
npm install
npm run dev
```
*(Server runs on http://localhost:5000)*

### 2. Start Frontend Client
```bash
cd frontend
npm install
npm run dev
```
*(Client runs on http://localhost:5173)*