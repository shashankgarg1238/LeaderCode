import { Link } from 'react-router-dom';
import { Code2, ArrowRight, CheckCircle2, LayoutDashboard, Bookmark, Calendar } from 'lucide-react';

const Landing = () => {
  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header / Navbar */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 4rem', borderBottom: '1px solid #eaecf0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="logo-badge">
            <Code2 size={20} />
          </div>
          <span style={{ fontWeight: 700, fontSize: '1.25rem', letterSpacing: '-0.02em' }}>LeaderCode</span>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/login" className="btn btn-secondary">
            Log In
          </Link>
          <Link to="/register" className="btn btn-primary">
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{ maxWidth: '900px', margin: '5rem auto 4rem', textAlign: 'center', padding: '0 1.5rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 0.85rem', backgroundColor: '#eff6ff', color: '#2563eb', borderRadius: '9999px', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1.5rem' }}>
          Coding Analytics & Study Workspace
        </div>
        <h1 style={{ fontSize: '3.2rem', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.03em', marginBottom: '1.5rem' }}>
          Track your LeetCode journey with clarity & minimal distraction.
        </h1>
        <p style={{ fontSize: '1.15rem', color: '#475467', maxWidth: '680px', margin: '0 auto 2.5rem', lineHeight: 1.6 }}>
          LeaderCode helps placement aspirants and DSA learners track solved problems, organize notes, set daily goals, and maintain revision schedules.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Link to="/register" className="btn btn-primary" style={{ padding: '0.75rem 1.75rem', fontSize: '1rem' }}>
            Start for Free <ArrowRight size={18} />
          </Link>
          <Link to="/login" className="btn btn-secondary" style={{ padding: '0.75rem 1.75rem', fontSize: '1rem' }}>
            Sign In
          </Link>
        </div>
      </section>

      {/* Feature Cards */}
      <section style={{ maxWidth: '1000px', margin: '0 auto 6rem', padding: '0 1.5rem' }}>
        <div className="card-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          <div className="stat-card" style={{ padding: '1.75rem' }}>
            <div style={{ width: '40px', height: '40px', backgroundColor: '#eff6ff', color: '#2563eb', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
              <LayoutDashboard size={22} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>LeetCode Live Sync</h3>
            <p style={{ color: '#666775', fontSize: '0.9rem' }}>
              Automatically sync your total solved count, Easy, Medium, Hard breakdown, and global ranking.
            </p>
          </div>

          <div className="stat-card" style={{ padding: '1.75rem' }}>
            <div style={{ width: '40px', height: '40px', backgroundColor: '#ecfdf5', color: '#047857', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
              <Bookmark size={22} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Organized Notes & Bookmarks</h3>
            <p style={{ color: '#666775', fontSize: '0.9rem' }}>
              Keep solution patterns, code snippets, and important questions stored in one neat workspace.
            </p>
          </div>

          <div className="stat-card" style={{ padding: '1.75rem' }}>
            <div style={{ width: '40px', height: '40px', backgroundColor: '#fffbeb', color: '#b45309', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
              <Calendar size={22} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Revision Planner & Goals</h3>
            <p style={{ color: '#666775', fontSize: '0.9rem' }}>
              Set daily targets and schedule problem revisions so you never forget optimal approaches.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ marginTop: 'auto', borderTop: '1px solid #eaecf0', padding: '2rem 4rem', textAlign: 'center', color: '#667085', fontSize: '0.875rem' }}>
        LeaderCode &copy; {new Date().getFullYear()} — Notion-inspired Coding Dashboard
      </footer>
    </div>
  );
};

export default Landing;
