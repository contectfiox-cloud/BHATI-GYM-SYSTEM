import React from 'react';
import { TrendingUp, Users, Video, Award, DollarSign, MapPin, ExternalLink, PlusCircle, CheckCircle2 } from './Icons';

export default function Dashboard({ videos, posts, contestants, referrals, earnings, setActiveTab, setIsAddVideoOpen }) {
  const postedVideosCount = videos.filter(v => v.status === 'Posted').length;
  const totalVideoViews = videos.reduce((acc, v) => acc + (v.views || 0), 0);
  const totalLeads = videos.reduce((acc, v) => acc + (v.leads || 0), 0);
  
  const totalRevenueGrowth = earnings.currentMonthlyRevenue - earnings.baselineMonthlyRevenue;
  const managerEarnings = (totalRevenueGrowth * earnings.commissionPercentage) / 100;
  
  return (
    <div className="dashboard-view">
      {/* Top Banner Offer Quick Access */}
      <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(255, 42, 75, 0.15), rgba(255, 107, 0, 0.1))', border: '1px solid rgba(255, 42, 75, 0.3)', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="stat-tag highlight" style={{ marginBottom: '0.5rem' }}>Active Campaign</span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 700 }}>
              🏆 Bhati Fitness Viral Creator Contest & Referral Drive
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '0.2rem' }}>
              Drive local reach in Amar Colony via 1-Month Free Membership Contest + 10% Referral Discount.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn-primary" onClick={() => setIsAddVideoOpen(true)}>
              <PlusCircle size={18} /> Log New Video
            </button>
            <button className="btn-secondary" onClick={() => setActiveTab('contest')}>
              <Award size={18} /> View Leaderboard
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="stats-grid">
        <div className="glass-card stat-card">
          <div className="stat-icon green">
            <DollarSign size={26} />
          </div>
          <div>
            <div className="stat-value">₹{managerEarnings.toLocaleString()}</div>
            <div className="stat-label">Your 10% Profit Share (Aug)</div>
            <span className="stat-tag highlight">10% Commission Deal</span>
          </div>
        </div>

        <div className="glass-card stat-card">
          <div className="stat-icon orange">
            <TrendingUp size={26} />
          </div>
          <div>
            <div className="stat-value">₹{earnings.currentMonthlyRevenue.toLocaleString()}</div>
            <div className="stat-label">Current Gym Revenue</div>
            <span className="stat-tag" style={{ background: 'rgba(0, 230, 118, 0.15)', color: '#00e676' }}>
              +₹{totalRevenueGrowth.toLocaleString()} Growth
            </span>
          </div>
        </div>

        <div className="glass-card stat-card">
          <div className="stat-icon">
            <Video size={26} />
          </div>
          <div>
            <div className="stat-value">{postedVideosCount} / {videos.length}</div>
            <div className="stat-label">Videos Published</div>
            <span className="stat-tag highlight">{totalVideoViews.toLocaleString()} Total Views</span>
          </div>
        </div>

        <div className="glass-card stat-card">
          <div className="stat-icon cyan">
            <Users size={26} />
          </div>
          <div>
            <div className="stat-value">{referrals.length} Signups</div>
            <div className="stat-label">Referrals Generated</div>
            <span className="stat-tag" style={{ background: 'rgba(0, 229, 255, 0.15)', color: '#00e5ff' }}>
              10% Disc. Active
            </span>
          </div>
        </div>
      </div>

      {/* Two Column Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {/* Quick Video Pipeline */}
        <div className="glass-card">
          <div className="section-header">
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem' }}>📹 High-Impact Video Pipeline</h3>
            <button className="icon-btn" onClick={() => setActiveTab('content')}>View All</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {videos.slice(0, 4).map((vid) => (
              <div key={vid.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '10px', border: '1px solid var(--border-card)' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{vid.title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-sub)' }}>{vid.notes}</div>
                </div>
                <span className={`badge badge-${vid.status.toLowerCase()}`}>
                  {vid.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Viral Leaderboard Top 3 */}
        <div className="glass-card">
          <div className="section-header">
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem' }}>🏆 Contest Leaderboard Top Creators</h3>
            <button className="icon-btn" onClick={() => setActiveTab('contest')}>Full Board</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {contestants.slice(0, 3).map((c, idx) => (
              <div key={c.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '10px', border: '1px solid var(--border-card)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div className={`rank-badge rank-${idx + 1}`}>{idx + 1}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{c.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--accent-primary)' }}>{c.handle}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{c.views.toLocaleString()} views</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--accent-success)' }}>{c.prizeEligible}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* External Profile Quick Bar */}
      <div className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <MapPin size={28} color="var(--accent-primary)" />
          <div>
            <div style={{ fontWeight: 700, fontSize: '1rem' }}>Bhati Fitness Centre - Amar Colony</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Official Instagram & Google Maps Listings</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <a href="https://www.instagram.com/bhati_fitness_official/" target="_blank" rel="noreferrer" className="btn-secondary" style={{ fontSize: '0.82rem', padding: '0.5rem 1rem' }}>
            Instagram Profile <ExternalLink size={14} />
          </a>
          <a href="https://maps.app.goo.gl/Yq6NupKxQjssWB946" target="_blank" rel="noreferrer" className="btn-secondary" style={{ fontSize: '0.82rem', padding: '0.5rem 1rem' }}>
            Google Maps Listing <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
