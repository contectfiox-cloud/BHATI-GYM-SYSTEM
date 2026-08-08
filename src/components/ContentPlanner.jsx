import React, { useState } from 'react';
import { Video, Image, Plus, CheckCircle, Eye, Tag, Edit3, Trash2 } from './Icons';

export default function ContentPlanner({ videos, setVideos, posts, setPosts, isAddVideoOpen, setIsAddVideoOpen }) {
  const [activeSubTab, setActiveSubTab] = useState('videos');
  const [filterStatus, setFilterStatus] = useState('All');
  
  // New Video Form State
  const [newTitle, setNewTitle] = useState('');
  const [newFormat, setNewFormat] = useState('Reel / Short');
  const [newNotes, setNewNotes] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingViews, setEditingViews] = useState(0);

  const handleAddVideo = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    
    const newVid = {
      id: 'v_' + Date.now(),
      title: newTitle,
      format: newFormat,
      status: 'Idea',
      views: 0,
      leads: 0,
      notes: newNotes || 'Custom video idea'
    };

    setVideos([newVid, ...videos]);
    setNewTitle('');
    setNewNotes('');
    setIsAddVideoOpen(false);
  };

  const handleUpdateStatus = (id, newStatus) => {
    setVideos(videos.map(v => v.id === id ? { ...v, status: newStatus } : v));
  };

  const handleUpdatePostStatus = (id, newStatus) => {
    setPosts(posts.map(p => p.id === id ? { ...p, status: newStatus } : p));
  };

  const handleSaveViews = (id) => {
    setVideos(videos.map(v => v.id === id ? { ...v, views: Number(editingViews) } : v));
    setEditingId(null);
  };

  const filteredVideos = filterStatus === 'All' 
    ? videos 
    : videos.filter(v => v.status === filterStatus);

  const filteredPosts = filterStatus === 'All'
    ? posts
    : posts.filter(p => p.status === filterStatus);

  return (
    <div className="content-planner-view">
      {/* Sub tabs + Filter controls */}
      <div className="section-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            className={`btn-secondary ${activeSubTab === 'videos' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('videos')}
            style={activeSubTab === 'videos' ? { background: 'var(--accent-primary)', color: 'white' } : {}}
          >
            <Video size={18} /> 10 Video Ideas ({videos.length})
          </button>
          <button 
            className={`btn-secondary ${activeSubTab === 'posts' ? 'active' : ''}`}
            onClick={() => setActiveSubTab('posts')}
            style={activeSubTab === 'posts' ? { background: 'var(--accent-primary)', color: 'white' } : {}}
          >
            <Image size={18} /> 10 Post Ideas ({posts.length})
          </button>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div className="filter-tabs">
            {['All', 'Idea', 'Scripted', 'Filmed', 'Posted', 'Scheduled'].map(status => (
              <button 
                key={status} 
                className={`filter-btn ${filterStatus === status ? 'active' : ''}`}
                onClick={() => setFilterStatus(status)}
              >
                {status}
              </button>
            ))}
          </div>

          <button className="btn-primary" onClick={() => setIsAddVideoOpen(true)}>
            <Plus size={18} /> Add {activeSubTab === 'videos' ? 'Video' : 'Post'}
          </button>
        </div>
      </div>

      {/* Videos Section */}
      {activeSubTab === 'videos' && (
        <div className="glass-card">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Video Title & Strategy</th>
                  <th>Format</th>
                  <th>Status</th>
                  <th>Views & Reach</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredVideos.map((vid, index) => (
                  <tr key={vid.id}>
                    <td style={{ color: 'var(--text-sub)', fontWeight: 600 }}>{index + 1}</td>
                    <td>
                      <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{vid.title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                        {vid.notes}
                      </div>
                    </td>
                    <td>
                      <span className="badge" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)' }}>
                        <Tag size={12} /> {vid.format}
                      </span>
                    </td>
                    <td>
                      <select 
                        value={vid.status} 
                        onChange={(e) => handleUpdateStatus(vid.id, e.target.value)}
                        className="form-control"
                        style={{ padding: '0.35rem 0.6rem', fontSize: '0.82rem', width: 'auto', background: 'rgba(0,0,0,0.5)' }}
                      >
                        <option value="Idea">💡 Idea</option>
                        <option value="Scripted">✍️ Scripted</option>
                        <option value="Filmed">🎬 Filmed</option>
                        <option value="Posted">🚀 Posted</option>
                      </select>
                    </td>
                    <td>
                      {editingId === vid.id ? (
                        <div style={{ display: 'flex', gap: '0.3rem' }}>
                          <input 
                            type="number" 
                            value={editingViews} 
                            onChange={(e) => setEditingViews(e.target.value)}
                            className="form-control"
                            style={{ width: '90px', padding: '0.2rem 0.4rem', fontSize: '0.82rem' }}
                          />
                          <button className="icon-btn" onClick={() => handleSaveViews(vid.id)}>Save</button>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Eye size={16} color="var(--accent-secondary)" />
                          <span style={{ fontWeight: 700 }}>{vid.views.toLocaleString()}</span>
                          <button className="icon-btn" style={{ padding: '0.15rem 0.35rem' }} onClick={() => { setEditingId(vid.id); setEditingViews(vid.views); }}>
                            <Edit3 size={12} />
                          </button>
                        </div>
                      )}
                    </td>
                    <td>
                      <button className="icon-btn" style={{ color: '#ff4d4d' }} onClick={() => setVideos(videos.filter(v => v.id !== vid.id))}>
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Posts Section */}
      {activeSubTab === 'posts' && (
        <div className="glass-card">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Post Title & Concept</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Engagement</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredPosts.map((post, index) => (
                  <tr key={post.id}>
                    <td style={{ color: 'var(--text-sub)', fontWeight: 600 }}>{index + 1}</td>
                    <td>
                      <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{post.title}</div>
                    </td>
                    <td>
                      <span className="badge" style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)' }}>
                        {post.type}
                      </span>
                    </td>
                    <td>
                      <select 
                        value={post.status} 
                        onChange={(e) => handleUpdatePostStatus(post.id, e.target.value)}
                        className="form-control"
                        style={{ padding: '0.35rem 0.6rem', fontSize: '0.82rem', width: 'auto', background: 'rgba(0,0,0,0.5)' }}
                      >
                        <option value="Idea">💡 Idea</option>
                        <option value="Scheduled">📅 Scheduled</option>
                        <option value="Posted">✅ Posted</option>
                      </select>
                    </td>
                    <td>
                      <span style={{ fontSize: '0.85rem', color: 'var(--accent-success)' }}>
                        {post.engagement}
                      </span>
                    </td>
                    <td>
                      <button className="icon-btn" style={{ color: '#ff4d4d' }} onClick={() => setPosts(posts.filter(p => p.id !== post.id))}>
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {isAddVideoOpen && (
        <div className="modal-overlay" onClick={() => setIsAddVideoOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Create New {activeSubTab === 'videos' ? 'Video Idea' : 'Post Concept'}</h3>
              <button className="close-btn" onClick={() => setIsAddVideoOpen(false)}>✕</button>
            </div>
            <form onSubmit={handleAddVideo}>
              <div className="form-group">
                <label>Title / Angle</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="e.g. 3 Quick Meals for Muscle Gain in Amar Colony"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Format</label>
                <select className="form-control" value={newFormat} onChange={(e) => setNewFormat(e.target.value)}>
                  <option value="Reel / Short">Reel / Short</option>
                  <option value="Carousel">Carousel Post</option>
                  <option value="Single Photo">Single Photo</option>
                  <option value="Story Series">Story Series</option>
                </select>
              </div>
              <div className="form-group">
                <label>Strategy & Notes</label>
                <textarea 
                  className="form-control" 
                  rows="3"
                  placeholder="What is the goal of this piece of content?"
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                ></textarea>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                <button type="button" className="btn-secondary" onClick={() => setIsAddVideoOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Add Idea</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
