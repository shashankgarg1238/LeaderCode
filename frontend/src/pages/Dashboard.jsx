import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../services/api';
import {
  RefreshCw,
  Trophy,
  CheckCircle,
  FileText,
  Target,
  Calendar,
  ExternalLink,
  Plus,
} from 'lucide-react';

const Dashboard = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [syncing, setSyncing] = useState(false);
  const [syncMsg, setSyncMsg] = useState({ type: '', text: '' });

  const [notes, setNotes] = useState([]);
  const [goals, setGoals] = useState([]);
  const [revisions, setRevisions] = useState([]);

  // Fetch recent summary data on mount
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [notesRes, goalsRes, revRes] = await Promise.all([
          api.get('/notes'),
          api.get('/goals'),
          api.get('/revisions'),
        ]);

        if (notesRes.data.success) setNotes(notesRes.data.notes.slice(0, 3));
        if (goalsRes.data.success) setGoals(goalsRes.data.goals.slice(0, 3));
        if (revRes.data.success) setRevisions(revRes.data.revisions.slice(0, 3));
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      }
    };

    fetchDashboardData();
  }, []);

  // LeetCode profile sync handler
  const handleSync = async () => {
    if (!user?.leetcodeUsername) {
      setSyncMsg({
        type: 'error',
        text: 'Please set your LeetCode username in the Profile page first.',
      });
      return;
    }

    setSyncing(true);
    setSyncMsg({ type: '', text: '' });

    try {
      const res = await api.post('/leetcode/sync');
      if (res.data.success) {
        updateUser({ leetcodeStats: res.data.leetcodeStats });
        setSyncMsg({ type: 'success', text: 'LeetCode stats updated successfully!' });
      }
    } catch (err) {
      setSyncMsg({
        type: 'error',
        text: err.response?.data?.message || 'Failed to sync LeetCode stats.',
      });
    } finally {
      setSyncing(false);
    }
  };

  const stats = user?.leetcodeStats || {};

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome back, {user?.name || 'Coder'} 👋</h1>
          <p className="page-subtitle">
            {user?.leetcodeUsername ? (
              <>LeetCode handle: <strong>@{user.leetcodeUsername}</strong></>
            ) : (
              'Connect your LeetCode username to sync stats'
            )}
          </p>
        </div>
        <button
          onClick={handleSync}
          disabled={syncing}
          className="btn btn-primary"
        >
          <RefreshCw size={16} className={syncing ? 'spin-icon' : ''} />
          {syncing ? 'Syncing...' : 'Sync LeetCode'}
        </button>
      </div>

      {syncMsg.text && (
        <div className={syncMsg.type === 'error' ? 'alert-error' : 'alert-success'}>
          {syncMsg.text}
        </div>
      )}

      {/* LeetCode Stats Overview Cards */}
      <div className="card-grid">
        <div className="stat-card">
          <div className="stat-header">
            <span>Total Solved</span>
            <CheckCircle size={18} color="#2563eb" />
          </div>
          <div className="stat-value">{stats.totalSolved || 0}</div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span>Easy Solved</span>
            <span className="badge badge-easy">Easy</span>
          </div>
          <div className="stat-value" style={{ color: '#047857' }}>
            {stats.easySolved || 0}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span>Medium Solved</span>
            <span className="badge badge-medium">Medium</span>
          </div>
          <div className="stat-value" style={{ color: '#b45309' }}>
            {stats.mediumSolved || 0}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span>Hard Solved</span>
            <span className="badge badge-hard">Hard</span>
          </div>
          <div className="stat-value" style={{ color: '#b91c1c' }}>
            {stats.hardSolved || 0}
          </div>
        </div>
      </div>

      {/* Summary Columns */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
        
        {/* Recent Notes */}
        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
              <FileText size={18} color="#2563eb" />
              <span>Recent Notes</span>
            </div>
            <Link to="/notes" className="btn btn-secondary btn-sm">View All</Link>
          </div>
          {notes.length === 0 ? (
            <p style={{ color: '#667085', fontSize: '0.875rem' }}>No notes created yet.</p>
          ) : (
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {notes.map((note) => (
                <li key={note._id} style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: '0.5rem' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{note.title}</div>
                  <div style={{ color: '#667085', fontSize: '0.8rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {note.content}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Active Goals */}
        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
              <Target size={18} color="#b45309" />
              <span>Active Goals</span>
            </div>
            <Link to="/goals" className="btn btn-secondary btn-sm">Manage</Link>
          </div>
          {goals.length === 0 ? (
            <p style={{ color: '#667085', fontSize: '0.875rem' }}>No goals set yet.</p>
          ) : (
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {goals.map((goal) => (
                <li key={goal._id} style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600 }}>
                    <span>{goal.title}</span>
                    <span style={{ fontSize: '0.8rem', color: goal.status === 'Completed' ? '#047857' : '#2563eb' }}>
                      {goal.completedCount} / {goal.targetCount}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Revision Planner */}
        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
              <Calendar size={18} color="#047857" />
              <span>Upcoming Revisions</span>
            </div>
            <Link to="/revisions" className="btn btn-secondary btn-sm">Planner</Link>
          </div>
          {revisions.length === 0 ? (
            <p style={{ color: '#667085', fontSize: '0.875rem' }}>No problem revisions scheduled.</p>
          ) : (
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {revisions.map((rev) => (
                <li key={rev._id} style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{rev.problemTitle}</div>
                    <div style={{ color: '#667085', fontSize: '0.75rem' }}>
                      {new Date(rev.scheduledDate).toLocaleDateString()}
                    </div>
                  </div>
                  <span className={`badge badge-${rev.difficulty?.toLowerCase() || 'medium'}`}>
                    {rev.difficulty}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
