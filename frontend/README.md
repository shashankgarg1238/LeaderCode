# LeaderCode - Frontend Application

Minimalist, Notion-inspired React frontend for the LeaderCode coding analytics platform.

## 🚀 Features

- **Dashboard**: High-level overview of LeetCode statistics (Total Solved, Easy, Medium, Hard breakdown), active goals, recent notes, and upcoming problem revisions.
- **LeetCode Live Sync**: Quick sync button to fetch live statistics directly from LeetCode.
- **Notes Workspace**: Searchable notes repository with tags, code intuition details, and problem links.
- **Bookmarks Manager**: Save and categorize challenging LeetCode questions by difficulty.
- **Goals Tracker**: Set daily/weekly problem target counts with interactive progress bars.
- **Revision Planner**: Schedule revision dates for solved problems to stay interview-ready.
- **Profile Settings**: Manage user info and connected LeetCode handle.

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite
- **Routing**: React Router v7
- **HTTP Client**: Axios (with Bearer Token interceptor)
- **Icons**: Lucide React
- **Styling**: Vanilla CSS (Notion-inspired minimalist theme)

## 🏃 Running Locally

```bash
# Install dependencies
npm install

# Start Vite dev server
npm run dev
```

The frontend will run at `http://localhost:5173` and proxy API calls to `http://localhost:5000`.
