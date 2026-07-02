# LeaderCode - Product Requirements Document (PRD)

**Version:** 1.0\
**Status:** Draft\
**Project Type:** MERN Stack Portfolio Project\
**Frontend:** React + JavaScript + Vite + Tailwind CSS\
**Backend:** Node.js + Express.js\
**Database:** MongoDB Atlas

------------------------------------------------------------------------

# 1. Product Vision

LeaderCode is a coding analytics platform for LeetCode users. It helps
students track their coding progress, organize notes, maintain revision
schedules, and stay consistent while preparing for technical interviews.

------------------------------------------------------------------------

# 2. Problem Statement

Many students solve LeetCode problems but struggle to: - Track progress
over time - Identify weak topics - Maintain revision notes - Stay
consistent - Organize interview preparation

LeaderCode solves these problems through a clean dashboard and
productivity tools.

------------------------------------------------------------------------

# 3. Objectives

## MVP Goals

-   User Authentication
-   LeetCode Username Integration
-   Dashboard
-   Notes CRUD
-   Bookmarks CRUD
-   Daily Goals CRUD
-   Revision Planner CRUD
-   Responsive UI

------------------------------------------------------------------------

# 4. Target Users

-   BCA Students
-   B.Tech Students
-   Placement Aspirants
-   Beginners learning DSA
-   LeetCode users

------------------------------------------------------------------------

# 5. Tech Stack

## Frontend

-   React
-   JavaScript
-   Vite
-   Tailwind CSS
-   React Router
-   Axios

## Backend

-   Node.js
-   Express.js
-   JWT
-   bcrypt

## Database

-   MongoDB Atlas
-   Mongoose

------------------------------------------------------------------------

# 6. Modules

## Authentication

-   Register
-   Login
-   Logout
-   Protected Routes

## Profile

-   Edit Profile
-   Bio
-   Avatar
-   LeetCode Username

## Dashboard

-   Total Solved
-   Easy / Medium / Hard
-   Contest Rating
-   Acceptance Rate
-   Last Sync Time

## Notes (CRUD)

-   Create
-   Read
-   Update
-   Delete

## Bookmarks (CRUD)

-   Create
-   Read
-   Update
-   Delete

## Goals (CRUD)

-   Create
-   Read
-   Update
-   Delete

## Revision Planner (CRUD)

-   Schedule
-   Update
-   Delete
-   Complete

------------------------------------------------------------------------

# 7. Database Collections

-   users
-   leetcodeStats
-   notes
-   bookmarks
-   goals
-   revisions

------------------------------------------------------------------------

# 8. Application Pages

-   Landing
-   Register
-   Login
-   Dashboard
-   Notes
-   Bookmarks
-   Goals
-   Revisions
-   Profile
-   404

------------------------------------------------------------------------

# 9. API Modules

-   Authentication
-   Profile
-   Dashboard
-   LeetCode Sync
-   Notes CRUD
-   Bookmarks CRUD
-   Goals CRUD
-   Revision CRUD

------------------------------------------------------------------------

# 10. Folder Structure

``` text
LeaderCode/
├── frontend/
├── backend/
├── docs/
│   └── PRD.md
├── README.md
└── .gitignore
```

------------------------------------------------------------------------

# 11. UI Guidelines

-   Minimal, Notion-inspired
-   White background
-   Light gray sidebar
-   Blue accent
-   Inter font
-   Responsive layout

------------------------------------------------------------------------

# 12. Development Roadmap

1.  Project Setup
2.  Authentication
3.  Profile
4.  LeetCode Sync
5.  Dashboard
6.  Notes CRUD
7.  Bookmarks CRUD
8.  Goals CRUD
9.  Revision Planner
10. UI Polish
11. Deployment

------------------------------------------------------------------------

# 13. Acceptance Criteria

-   Authentication works
-   Dashboard displays correct data
-   CRUD modules function correctly
-   Responsive UI
-   Project deployed successfully

------------------------------------------------------------------------

# 14. Future Scope

-   AI Study Recommendations
-   Dark Mode
-   Email Reminders
-   Advanced Analytics
-   Calendar Integration

------------------------------------------------------------------------

# 15. Conclusion

LeaderCode is a beginner-friendly MERN project focused on demonstrating
authentication, REST APIs, CRUD operations, MongoDB, responsive UI, and
external data integration. It is intended to be a strong portfolio
project for internships and placements.
