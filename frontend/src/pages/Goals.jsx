import { useState, useEffect } from 'react';
import api from '../services/api';
import { Target, Plus, Trash2, CheckCircle2, X } from 'lucide-react';

const Goals = () => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [targetCount, setTargetCount] = useState(5);
  const [deadline, setDeadline] = useState('');
  const [error, setError] = useState('');

  // Fetch Goals
  const fetchGoals = async () => {
    try {
      setLoading(true);
      const res = await api.get('/goals');
      if (res.data.success) {
        setGoals(res.data.goals);
      }
    } catch (err) {
      console.error('Error fetching goals:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleOpenModal = () => {
    setError('');
    setTitle('');
    setTargetCount(5);
    setDeadline('');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await api.post('/goals', {
        title,
        targetCount: Number(targetCount),
        deadline: deadline || null,
      });

      if (res.data.success) {
        fetchGoals();
        handleCloseModal();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create goal.');
    }
  };

  const handleIncrement = async (goal) => {
    const newCount = goal.completedCount + 1;
    const newStatus = newCount >= goal.targetCount ? 'Completed' : 'In Progress';

    try {
      const res = await api.put(`/goals/${goal._id}`, {
        completedCount: newCount,
        status: newStatus,
      });
      if (res.data.success) {
        setGoals(goals.map((g) => (g._id === goal._id ? res.data.goal : g)));
      }
    } catch (err) {
      alert('Failed to update goal progress');
    }
  };

  const handleDelete = async (goalId) => {
    if (!window.confirm('Delete this goal?')) return;

    try {
      const res = await api.delete(`/goals/${goalId}`);
      if (res.data.success) {
        setGoals(goals.filter((g) => g._id !== goalId));
      }
    } catch (err) {
      alert('Failed to delete goal');
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Daily & Weekly Goals</h1>
          <p className="page-subtitle">Track target problem solve counts to maintain consistency</p>
        </div>
        <button onClick={handleOpenModal} className="btn btn-primary">
          <Plus size={18} /> New Goal
        </button>
      </div>

      {loading ? (
        <p style={{ color: '#667085' }}>Loading goals...</p>
      ) : goals.length === 0 ? (
        <div className="empty-state">
          <Target size={36} color="#98a2b3" />
          <h3 className="empty-title">No active goals</h3>
          <p className="empty-desc">Set a problem solving goal to stay focused on your target.</p>
          <button onClick={handleOpenModal} className="btn btn-primary btn-sm">
            <Plus size={16} /> New Goal
          </button>
        </div>
      ) : (
        <div className="card-grid">
          {goals.map((goal) => {
            const percent = Math.min(100, Math.round((goal.completedCount / goal.targetCount) * 100));
            const isDone = goal.status === 'Completed' || percent >= 100;

            return (
              <div key={goal._id} className="stat-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#101828' }}>{goal.title}</h3>
                    <button onClick={() => handleDelete(goal._id)} className="btn btn-danger btn-sm" style={{ padding: '0.2rem 0.4rem', border: 'none' }}>
                      <Trash2 size={14} />
                    </button>
                  </div>

                  {/* Progress Info */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: 600, color: '#475467', marginBottom: '0.5rem' }}>
                    <span>Progress: {goal.completedCount} / {goal.targetCount}</span>
                    <span>{percent}%</span>
                  </div>

                  {/* Progress Bar */}
                  <div style={{ height: '8px', backgroundColor: '#eaecf0', borderRadius: '4px', overflow: 'hidden', marginBottom: '1rem' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${percent}%`,
                        backgroundColor: isDone ? '#047857' : '#2563eb',
                        transition: 'width 0.3s ease',
                      }}
                    />
                  </div>

                  {goal.deadline && (
                    <div style={{ fontSize: '0.8rem', color: '#667085' }}>
                      Deadline: {new Date(goal.deadline).toLocaleDateString()}
                    </div>
                  )}
                </div>

                <div style={{ marginTop: '1.25rem' }}>
                  {isDone ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#047857', fontWeight: 600, fontSize: '0.875rem' }}>
                      <CheckCircle2 size={16} /> Completed!
                    </div>
                  ) : (
                    <button
                      onClick={() => handleIncrement(goal)}
                      className="btn btn-secondary btn-sm"
                      style={{ width: '100%' }}
                    >
                      +1 Problem Solved
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* New Goal Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h2 className="modal-title">Set a New Goal</h2>
              <button onClick={handleCloseModal} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="#667085" />
              </button>
            </div>

            {error && <div className="alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Goal Description</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., Solve 10 Dynamic Programming Problems"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Target Problem Count</label>
                <input
                  type="number"
                  min="1"
                  className="form-input"
                  value={targetCount}
                  onChange={(e) => setTargetCount(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Target Date / Deadline (Optional)</label>
                <input
                  type="date"
                  className="form-input"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                />
              </div>

              <div className="modal-actions">
                <button type="button" onClick={handleCloseModal} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Goals;
