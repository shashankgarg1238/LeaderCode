import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { User as UserIcon, RefreshCw, Save, Trophy, Code } from 'lucide-react';

const Profile = () => {
  const { user, updateUser } = useContext(AuthContext);

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [leetcodeUsername, setLeetcodeUsername] = useState(user?.leetcodeUsername || '');

  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Update profile handler
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });

    try {
      const res = await api.put('/users/profile', {
        name,
        email,
        leetcodeUsername,
      });

      if (res.data.success) {
        updateUser(res.data.user);
        setMessage({ type: 'success', text: 'Profile updated successfully!' });
      }
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.message || 'Failed to update profile.',
      });
    } finally {
      setSaving(false);
    }
  };

  // Sync LeetCode stats handler
  const handleSyncLeetCode = async () => {
    if (!leetcodeUsername) {
      setMessage({ type: 'error', text: 'Please enter a valid LeetCode username first.' });
      return;
    }

    setSyncing(true);
    setMessage({ type: '', text: '' });

    try {
      const res = await api.post('/leetcode/sync');
      if (res.data.success) {
        updateUser({ leetcodeStats: res.data.leetcodeStats });
        setMessage({ type: 'success', text: 'LeetCode profile synced live!' });
      }
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.message || 'Failed to sync LeetCode statistics.',
      });
    } finally {
      setSyncing(false);
    }
  };

  const stats = user?.leetcodeStats || {};

  return (
    <div style={{ maxWidth: '800px' }}>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile Settings</h1>
          <p className="page-subtitle">Manage your personal details and LeetCode integration</p>
        </div>
      </div>

      {message.text && (
        <div className={message.type === 'error' ? 'alert-error' : 'alert-success'}>
          {message.text}
        </div>
      )}

      {/* Profile Form Card */}
      <div className="stat-card" style={{ marginBottom: '2rem', padding: '2rem' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.5rem', color: '#101828' }}>
          Personal Information
        </h2>

        <form onSubmit={handleSaveProfile}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">LeetCode Username</label>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <input
                type="text"
                className="form-input"
                placeholder="e.g., alex_coder"
                value={leetcodeUsername}
                onChange={(e) => setLeetcodeUsername(e.target.value)}
              />
              <button
                type="button"
                onClick={handleSyncLeetCode}
                disabled={syncing}
                className="btn btn-secondary"
                style={{ flexShrink: 0 }}
              >
                <RefreshCw size={16} className={syncing ? 'spin-icon' : ''} />
                {syncing ? 'Syncing...' : 'Sync Live Data'}
              </button>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              <Save size={16} /> {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>
      </div>

      {/* LeetCode Live Statistics Preview Card */}
      <div className="stat-card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <Code size={22} color="#2563eb" />
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#101828' }}>
            Synced LeetCode Statistics
          </h2>
        </div>

        <div className="card-grid" style={{ marginBottom: 0 }}>
          <div style={{ backgroundColor: '#f9f9fb', padding: '1rem', borderRadius: '8px', border: '1px solid #eaecf0' }}>
            <div style={{ fontSize: '0.8rem', color: '#667085' }}>Global Ranking</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#101828', marginTop: '0.25rem' }}>
              #{stats.ranking ? stats.ranking.toLocaleString() : 'N/A'}
            </div>
          </div>

          <div style={{ backgroundColor: '#f9f9fb', padding: '1rem', borderRadius: '8px', border: '1px solid #eaecf0' }}>
            <div style={{ fontSize: '0.8rem', color: '#667085' }}>Total Problems Solved</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#2563eb', marginTop: '0.25rem' }}>
              {stats.totalSolved || 0}
            </div>
          </div>

          <div style={{ backgroundColor: '#f9f9fb', padding: '1rem', borderRadius: '8px', border: '1px solid #eaecf0' }}>
            <div style={{ fontSize: '0.8rem', color: '#667085' }}>Easy / Medium / Hard</div>
            <div style={{ fontSize: '1rem', fontWeight: 600, marginTop: '0.35rem' }}>
              <span style={{ color: '#047857' }}>{stats.easySolved || 0} E</span> /{' '}
              <span style={{ color: '#b45309' }}>{stats.mediumSolved || 0} M</span> /{' '}
              <span style={{ color: '#b91c1c' }}>{stats.hardSolved || 0} H</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
