import { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Search, Trash2, Edit2, FileText, ExternalLink, X } from 'lucide-react';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState(null);
  
  // Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [problemUrl, setProblemUrl] = useState('');
  const [error, setError] = useState('');

  // Fetch all notes
  const fetchNotes = async () => {
    try {
      setLoading(true);
      const res = await api.get('/notes');
      if (res.data.success) {
        setNotes(res.data.notes);
      }
    } catch (err) {
      console.error('Error fetching notes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Open Modal for Create or Edit
  const handleOpenModal = (note = null) => {
    setError('');
    if (note) {
      setEditingNoteId(note._id);
      setTitle(note.title);
      setContent(note.content);
      setTagsInput(note.tags ? note.tags.join(', ') : '');
      setProblemUrl(note.problemUrl || '');
    } else {
      setEditingNoteId(null);
      setTitle('');
      setContent('');
      setTagsInput('');
      setProblemUrl('');
    }
    setIsModalOpen(true);
  };

  // Close Modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  // Submit Note Form (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const tagsArray = tagsInput
      .split(',')
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);

    const payload = {
      title,
      content,
      tags: tagsArray,
      problemUrl,
    };

    try {
      if (editingNoteId) {
        // Update
        const res = await api.put(`/notes/${editingNoteId}`, payload);
        if (res.data.success) {
          fetchNotes();
          handleCloseModal();
        }
      } else {
        // Create
        const res = await api.post('/notes', payload);
        if (res.data.success) {
          fetchNotes();
          handleCloseModal();
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save note.');
    }
  };

  // Delete Note
  const handleDelete = async (noteId) => {
    if (!window.confirm('Are you sure you want to delete this note?')) return;

    try {
      const res = await api.delete(`/notes/${noteId}`);
      if (res.data.success) {
        setNotes(notes.filter((note) => note._id !== noteId));
      }
    } catch (err) {
      alert('Failed to delete note');
    }
  };

  // Filter notes by search term
  const filteredNotes = notes.filter((note) => {
    const query = searchTerm.toLowerCase();
    return (
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query) ||
      (note.tags && note.tags.some((tag) => tag.toLowerCase().includes(query)))
    );
  });

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Notes Workspace</h1>
          <p className="page-subtitle">Organize solution approaches, patterns, and DSA notes</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn btn-primary">
          <Plus size={18} /> New Note
        </button>
      </div>

      {/* Search Bar */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
          <Search size={18} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#667085' }} />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: '2.5rem' }}
            placeholder="Search notes by title, pattern, or tag..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Notes Grid */}
      {loading ? (
        <p style={{ color: '#667085' }}>Loading notes...</p>
      ) : filteredNotes.length === 0 ? (
        <div className="empty-state">
          <FileText size={36} color="#98a2b3" />
          <h3 className="empty-title">No notes found</h3>
          <p className="empty-desc">Create your first study note to organize key problem techniques.</p>
          <button onClick={() => handleOpenModal()} className="btn btn-primary btn-sm">
            <Plus size={16} /> Create Note
          </button>
        </div>
      ) : (
        <div className="card-grid">
          {filteredNotes.map((note) => (
            <div key={note._id} className="stat-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#101828' }}>{note.title}</h3>
                  <div style={{ display: 'flex', gap: '0.25rem' }}>
                    <button onClick={() => handleOpenModal(note)} className="btn btn-secondary btn-sm" style={{ padding: '0.2rem 0.4rem', border: 'none' }}>
                      <Edit2 size={14} />
                    </button>
                    <button onClick={() => handleDelete(note._id)} className="btn btn-danger btn-sm" style={{ padding: '0.2rem 0.4rem', border: 'none' }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <p style={{ fontSize: '0.875rem', color: '#475467', whiteSpace: 'pre-wrap', marginBottom: '1rem', lineHeight: 1.5 }}>
                  {note.content}
                </p>
              </div>

              <div>
                {/* Tags */}
                {note.tags && note.tags.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.75rem' }}>
                    {note.tags.map((tag, idx) => (
                      <span key={idx} style={{ backgroundColor: '#f2f4f7', color: '#344054', fontSize: '0.75rem', fontWeight: 500, padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Problem Link */}
                {note.problemUrl && (
                  <a
                    href={note.problemUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: '#2563eb', fontWeight: 500 }}
                  >
                    Problem Link <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal for Create/Edit Note */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h2 className="modal-title">{editingNoteId ? 'Edit Note' : 'Create New Note'}</h2>
              <button onClick={handleCloseModal} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="#667085" />
              </button>
            </div>

            {error && <div className="alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Note Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., Two Pointer Technique Pattern"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Content / Approach Details</label>
                <textarea
                  className="form-textarea"
                  placeholder="Write your explanation, code intuition, or complexity analysis here..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  rows={5}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Tags (comma separated)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Arrays, Dynamic Programming, Fast Pointer"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">LeetCode Problem URL (Optional)</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://leetcode.com/problems/..."
                  value={problemUrl}
                  onChange={(e) => setProblemUrl(e.target.value)}
                />
              </div>

              <div className="modal-actions">
                <button type="button" onClick={handleCloseModal} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingNoteId ? 'Save Changes' : 'Create Note'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notes;
