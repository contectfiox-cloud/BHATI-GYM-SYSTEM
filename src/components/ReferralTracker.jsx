import React, { useState } from 'react';
import { Users, Plus, CheckCircle, Clock, Percent, Trash2 } from './Icons';

export default function ReferralTracker({ referrals, setReferrals }) {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [referrerName, setReferrerName] = useState('');
  const [referrerPhone, setReferrerPhone] = useState('');
  const [newMemberName, setNewMemberName] = useState('');
  const [dateJoined, setDateJoined] = useState(new Date().toISOString().split('T')[0]);

  const handleAddReferral = (e) => {
    e.preventDefault();
    if (!referrerName || !newMemberName) return;

    const newRef = {
      id: 'r_' + Date.now(),
      referrerName,
      referrerPhone: referrerPhone || 'N/A',
      newMemberName,
      dateJoined,
      discountApplied: false,
      status: 'Pending'
    };

    setReferrals([newRef, ...referrals]);
    setReferrerName('');
    setReferrerPhone('');
    setNewMemberName('');
    setIsAddOpen(false);
  };

  const handleDeleteReferral = (id, referrer) => {
    if (window.confirm(`Are you sure you want to delete referral by "${referrer}"?`)) {
      setReferrals(referrals.filter(r => r.id !== id));
    }
  };

  const toggleDiscount = (id) => {
    setReferrals(referrals.map(r => {
      if (r.id === id) {
        const nextState = !r.discountApplied;
        return {
          ...r,
          discountApplied: nextState,
          status: nextState ? 'Redeemed' : 'Pending'
        };
      }
      return r;
    }));
  };

  const redeemedCount = referrals.filter(r => r.discountApplied).length;
  const pendingCount = referrals.length - redeemedCount;

  return (
    <div className="referral-view">
      {/* Referral Banner */}
      <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(0, 229, 255, 0.1), rgba(0, 230, 118, 0.1))', border: '1px solid rgba(0, 229, 255, 0.25)', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
              <Percent color="var(--accent-secondary)" size={24} />
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem' }}>10% Referral Discount Program Hub</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              Existing members get <strong>10% OFF</strong> their next month fee when they bring a new paying member!
            </p>
          </div>
          <button className="btn-primary" onClick={() => setIsAddOpen(true)}>
            <Plus size={18} /> Log New Referral
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        <div className="glass-card stat-card">
          <div className="stat-icon cyan">
            <Users size={24} />
          </div>
          <div>
            <div className="stat-value">{referrals.length}</div>
            <div className="stat-label">Total Referrals</div>
          </div>
        </div>

        <div className="glass-card stat-card">
          <div className="stat-icon green">
            <CheckCircle size={24} />
          </div>
          <div>
            <div className="stat-value">{redeemedCount}</div>
            <div className="stat-label">Discounts Redeemed</div>
          </div>
        </div>

        <div className="glass-card stat-card">
          <div className="stat-icon orange">
            <Clock size={24} />
          </div>
          <div>
            <div className="stat-value">{pendingCount}</div>
            <div className="stat-label">Pending Discounts</div>
          </div>
        </div>
      </div>

      {/* Referrals Table */}
      <div className="glass-card">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Existing Member (Referrer)</th>
                <th>Phone</th>
                <th>New Member Joined</th>
                <th>10% Discount Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {referrals.map((r) => (
                <tr key={r.id}>
                  <td style={{ color: 'var(--text-sub)' }}>{r.dateJoined}</td>
                  <td>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{r.referrerName}</div>
                  </td>
                  <td style={{ color: 'var(--text-muted)' }}>{r.referrerPhone}</td>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--accent-secondary)' }}>{r.newMemberName}</div>
                  </td>
                  <td>
                    <span className="badge" style={{
                      background: r.discountApplied ? 'rgba(0, 230, 118, 0.15)' : 'rgba(255, 179, 0, 0.15)',
                      color: r.discountApplied ? '#00e676' : '#ffb300'
                    }}>
                      {r.discountApplied ? '✅ 10% Discount Redeemed' : '⏳ Discount Pending'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button 
                        className="btn-secondary"
                        style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                        onClick={() => toggleDiscount(r.id)}
                      >
                        Toggle Status
                      </button>
                      <button 
                        className="icon-btn" 
                        title="Delete Referral"
                        style={{ background: 'rgba(255, 42, 75, 0.1)', color: '#ff4d4d' }}
                        onClick={() => handleDeleteReferral(r.id, r.referrerName)}
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {isAddOpen && (
        <div className="modal-overlay" onClick={() => setIsAddOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Log New Member Referral</h3>
              <button className="close-btn" onClick={() => setIsAddOpen(false)}>✕</button>
            </div>
            <form onSubmit={handleAddReferral}>
              <div className="form-group">
                <label>Existing Member Name (Referrer)</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="e.g. Amit Singh"
                  value={referrerName}
                  onChange={(e) => setReferrerName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Referrer Phone Number</label>
                <input 
                  type="tel" 
                  className="form-control" 
                  placeholder="9876543210"
                  value={referrerPhone}
                  onChange={(e) => setReferrerPhone(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>New Joined Member Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="e.g. Deepak Kumar"
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Date Joined</label>
                <input 
                  type="date" 
                  className="form-control" 
                  value={dateJoined}
                  onChange={(e) => setDateJoined(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                <button type="button" className="btn-secondary" onClick={() => setIsAddOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Save Referral</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
