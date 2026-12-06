# LeaderCode - Future Scope & Product Roadmap

This document outlines the planned future features, technical improvements, and long-term vision for **LeaderCode**.

---

## 🚀 1. AI-Powered Study Recommendations & Company Planners

- **Smart Weak Area Detection**: Analyze solved LeetCode topics (e.g., Graphs, Dynamic Programming, Tries) and detect areas where accuracy or practice frequency is low.
- **Company-Specific Question Lists**: Fetch and display curated lists of frequently asked interview questions categorized by top tech companies (e.g., Google, Amazon, Meta, Microsoft, TCS, Infosys) filtered by timeframe (last 30 days, 6 months, all-time).
- **AI-Powered Customized Study Planners**: Generate personalized day-by-day or week-by-week study planners tailored to a student's available preparation timeline and targeted companies (e.g., "30-Day Amazon SDE Preparation Plan").
- **AI Recommendation Engine**: Integrate OpenAI or Gemini APIs to automatically suggest the top 3 LeetCode problems to solve next based on individual progress and target company goals.
- **Automated Hint & Explanation Summarizer**: Allow users to generate simplified step-by-step intuition guides and pattern summaries for bookmarked problems using AI.

---

## 🌙 2. Dark Mode & Custom Themes

- **Full Dark Theme**: Add a sleek, Notion-inspired dark mode toggle (`#191919` background with soft gray cards `#222222`) to reduce eye strain during late-night coding sessions.
- **Theme Preferences**: Allow users to switch between Light, Dark, and System Default themes, persisted in user settings.

---

## 📧 3. Automated Email Reminders & Notifications

- **Daily Revision Digest**: Send a daily morning email summarizing upcoming scheduled revisions and due goals.
- **Streak Protection Alerts**: Notify users if they haven't synced or solved a problem in 48 hours to help maintain coding consistency.
- **Nodemailer / SendGrid Integration**: Scheduled background cron jobs for email delivery.

---

## 📊 4. Advanced Analytics & Heatmaps

- **Submission Heatmap**: GitHub/LeetCode style contribution calendar grid visualizing daily problem solving activity.
- **Topic-wise Breakdown Charts**: Visual charts (bar/pie charts using Chart.js or Recharts) showing topic distribution (Arrays, Trees, Graphs, DP).
- **Contest Rating Tracking**: Historical graph tracking contest rating progress over time.

---

## 📅 5. Calendar Integration & Export

- **iCal / Google Calendar Sync**: Export revision schedules directly into Google Calendar or Apple Calendar.
- **Notion & Markdown Export**: Allow exporting notes, bookmarks, and study plans into standard Markdown (`.md`) or PDF formats.

---

## 👥 6. Social & Peer Leaderboards (LeaderCode Community)

- **Peer Leaderboards**: Compare problem-solving progress with friends or college batchmates on a private room leaderboard.
- **Public Study Profiles**: Customizable public shareable link (`leadercode.dev/u/username`) showcasing total solved stats, badges, and public notes for resume portfolios.

---

## 🗺️ Implementation Roadmap Phase 2

| Feature | Target Version | Priority |
| :--- | :---: | :---: |
| Dark Mode Toggle | v1.1 | High |
| Advanced Analytics & Charts | v1.2 | High |
| Email Reminders | v1.3 | Medium |
| AI Company Question Lists & Custom Planners | v2.0 | High |
| Google Calendar & Export | v2.1 | Medium |
| Social Leaderboards | v2.2 | Low |
