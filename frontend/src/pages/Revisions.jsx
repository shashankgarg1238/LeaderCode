import { useState, useEffect } from 'react';
import api from '../services/api';
import { CalendarCheck, Plus, Trash2, CheckCircle2, Circle, ExternalLink, X } from 'lucide-react';

const Revisions = () => {
  const [revisions, setRevisions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [problemTitle, setProblemTitle] = useState('');
  const [problemUrl, setProblemUrl] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [scheduledDate, setScheduledDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  // Fetch revisions
  const fetchRevisions = async () => {
    try {
      setLoading(true);
      const res = await api.get('/revisions');
      if (res.data.success) {
        setRevisions(res.data.revisions);
      }
    } catch (err) {
      console.error('Error fetching revisions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRevisions();
  }, []);

  const handleOpenModal = () => {
    setError('');
    setProblemTitle('');
    setProblemUrl('');
    setDifficulty('Medium');
    // Default to tomorrow's date
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setScheduledDate(tomorrow.toISOString().split('T')[0]);
    setNotes('');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await api.post('/revisions', {
        problemTitle,
        problemUrl,
        difficulty,
        scheduledDate,
        notes,
      });

      if (res.data.success) {
        fetchRevisions();
        handleCloseModal();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to schedule revision.');
    }
  };

  const handleToggleComplete = async (revision) => {
    try {
      const res = await api.put(`/revisions/${revision._id}`, {
        isCompleted: !revision.isCompleted,
      });
      if (res.data.success) {
        setRevisions(
          revisions.map((r) => (r._id === revision._id ? res.data.revision : r))
        );
      }
    } catch (err) {
      alert('Failed to update revision status');
    }
  };

  const handleDelete = async (revisionId) => {
    if (!window.confirm('Delete this revision schedule?')) return;

    try {
      const res = await api.delete(`/revisions/${revisionId}`);
      if (res.data.success) {
        setRevisions(revisions.filter((r) => r._id !== revisionId));
      }
    } catch (err) {
      alert('Failed to delete revision item');
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Revision Planner</h1>
          <p className="page-subtitle">Schedule and revisit questions to lock in concepts for interviews</p>
        </div>
        <button onClick={handleOpenModal} className="btn btn-primary">
          <Plus size={18} /> Schedule Revision
        </button>
      </div>

      {loading ? (
        <p style={{ color: '#667085' }}>Loading revisions...</p>
      ) : revisions.length === 0 ? (
        <div className="empty-state">
          <CalendarCheck size={36} color="#98a2b3" />
          <h3 className="empty-title">No revision items scheduled</h3>
          <p className="empty-desc">Schedule past problems to revise periodically.</p>
          <button onClick={handleOpenModal} className="btn btn-primary btn-sm">
            <Plus size={16} /> Schedule Revision
          </button>
        </div>
      ) : (
        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}>Status</th>
                <th>Problem</th>
                <th>Difficulty</th>
                <th>Scheduled Date</th>
                <th>Key Takeaway</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {revisions.map((item) => (
                <tr key={item._id} style={{ opacity: item.isCompleted ? 0.65 : 1 }}>
                  <td>
                    <button
                      onClick={() => handleToggleComplete(item)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                    >
                      {item.isCompleted ? (
                        <CheckCircle2 size={20} color="#047857" />
                      ) : (
                        <Circle size={20} color="#98a2b3" />
                      )}
                    </button>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600, color: '#101828', textDecoration: item.isCompleted ? 'line-through' : 'none' }}>
                      {item.problemTitle}
                    </div>
                    {item.problemUrl && (
                      <a
                        href={item.problemUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{ fontSize: '0.75rem', color: '#2563eb', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}
                      >
                        Link <ExternalLink size={10} />
                      </a>
                    )}
                  </td>
                  <td>
                    <span className={`badge badge-${item.difficulty?.toLowerCase() || 'medium'}`}>
                      {item.difficulty}
                    </span>
                  </td>
                  <td>{new Date(item.scheduledDate).toLocaleDateString()}</td>
                  <td style={{ fontSize: '0.85rem', color: '#475467', maxWidth: '250px' }}>
                    {item.notes || '—'}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="btn btn-danger btn-sm"
                      style={{ padding: '0.25rem 0.5rem' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal for Scheduling Revision */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h2 className="modal-title">Schedule a Revision</h2>
              <button onClick={handleCloseModal} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="#667085" />
              </button>
            </div>

            {error && <div className="alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Problem Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., 3Sum or Course Schedule"
                  value={problemTitle}
                  onChange={(e) => setProblemTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Difficulty</label>
                <select
                  className="form-select"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Revision Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Problem URL (Optional)</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://leetcode.com/problems/..."
                  value={problemUrl}
                  onChange={(e) => setProblemUrl(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Key Reminder / Takeaway (Optional)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., Remember to handle duplicates using while loop"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="modal-actions">
                <button type="button" onClick={handleCloseModal} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Revisions;
