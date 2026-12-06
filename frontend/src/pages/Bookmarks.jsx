import { useState, useEffect } from 'react';
import api from '../services/api';
import { Bookmark as BookmarkIcon, Plus, Trash2, ExternalLink, X } from 'lucide-react';

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [problemId, setProblemId] = useState('');
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  // Fetch bookmarks
  const fetchBookmarks = async () => {
    try {
      setLoading(true);
      const res = await api.get('/bookmarks');
      if (res.data.success) {
        setBookmarks(res.data.bookmarks);
      }
    } catch (err) {
      console.error('Error fetching bookmarks:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const handleOpenModal = () => {
    setError('');
    setProblemId('');
    setTitle('');
    setDifficulty('Easy');
    setUrl('');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await api.post('/bookmarks', {
        problemId,
        title,
        difficulty,
        url,
      });

      if (res.data.success) {
        fetchBookmarks();
        handleCloseModal();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add bookmark.');
    }
  };

  const handleDelete = async (bookmarkId) => {
    if (!window.confirm('Remove this bookmark?')) return;

    try {
      const res = await api.delete(`/bookmarks/${bookmarkId}`);
      if (res.data.success) {
        setBookmarks(bookmarks.filter((b) => b._id !== bookmarkId));
      }
    } catch (err) {
      alert('Failed to delete bookmark');
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Bookmarked Problems</h1>
          <p className="page-subtitle">Quick reference list of important problems to re-visit</p>
        </div>
        <button onClick={handleOpenModal} className="btn btn-primary">
          <Plus size={18} /> Add Bookmark
        </button>
      </div>

      {loading ? (
        <p style={{ color: '#667085' }}>Loading bookmarks...</p>
      ) : bookmarks.length === 0 ? (
        <div className="empty-state">
          <BookmarkIcon size={36} color="#98a2b3" />
          <h3 className="empty-title">No bookmarks added</h3>
          <p className="empty-desc">Save challenging LeetCode questions for quick access during preparation.</p>
          <button onClick={handleOpenModal} className="btn btn-primary btn-sm">
            <Plus size={16} /> Add Bookmark
          </button>
        </div>
      ) : (
        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Problem ID</th>
                <th>Title</th>
                <th>Difficulty</th>
                <th>Link</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookmarks.map((item) => (
                <tr key={item._id}>
                  <td><strong>#{item.problemId}</strong></td>
                  <td style={{ fontWeight: 600, color: '#101828' }}>{item.title}</td>
                  <td>
                    <span className={`badge badge-${item.difficulty?.toLowerCase() || 'easy'}`}>
                      {item.difficulty}
                    </span>
                  </td>
                  <td>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#2563eb' }}
                      >
                        Open LeetCode <ExternalLink size={14} />
                      </a>
                    ) : (
                      <span style={{ color: '#98a2b3' }}>N/A</span>
                    )}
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

      {/* Add Bookmark Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h2 className="modal-title">Bookmark a Problem</h2>
              <button onClick={handleCloseModal} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="#667085" />
              </button>
            </div>

            {error && <div className="alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Problem ID / Number</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., 1 or two-sum"
                  value={problemId}
                  onChange={(e) => setProblemId(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Problem Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., Two Sum"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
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
                <label className="form-label">LeetCode Problem URL</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://leetcode.com/problems/two-sum"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
              </div>

              <div className="modal-actions">
                <button type="button" onClick={handleCloseModal} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Bookmark
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bookmarks;
