import React, { useState, useEffect } from 'react';
import { 
  Dumbbell, 
  LayoutDashboard, 
  Video, 
  Trophy, 
  Users, 
  MapPin, 
  DollarSign, 
  Instagram, 
  Sparkles,
  RotateCcw
} from './components/Icons';

import Dashboard from './components/Dashboard';
import ContentPlanner from './components/ContentPlanner';
import ContestLeaderboard from './components/ContestLeaderboard';
import ReferralTracker from './components/ReferralTracker';
import GoogleMapsChecklist from './components/GoogleMapsChecklist';
import EarningsCalculator from './components/EarningsCalculator';

import { 
  initialVideos, 
  initialPosts, 
  initialContestants, 
  initialReferrals, 
  initialMapsChecklist, 
  initialEarningsData 
} from './data/initialData';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAddVideoOpen, setIsAddVideoOpen] = useState(false);

  // Persistent State via LocalStorage
  const [videos, setVideos] = useState(() => {
    const saved = localStorage.getItem('bhati_videos');
    return saved ? JSON.parse(saved) : initialVideos;
  });

  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem('bhati_posts');
    return saved ? JSON.parse(saved) : initialPosts;
  });

  const [contestants, setContestants] = useState(() => {
    const saved = localStorage.getItem('bhati_contestants');
    return saved ? JSON.parse(saved) : initialContestants;
  });

  const [referrals, setReferrals] = useState(() => {
    const saved = localStorage.getItem('bhati_referrals');
    return saved ? JSON.parse(saved) : initialReferrals;
  });

  const [checklist, setChecklist] = useState(() => {
    const saved = localStorage.getItem('bhati_checklist');
    return saved ? JSON.parse(saved) : initialMapsChecklist;
  });

  const [earnings, setEarnings] = useState(() => {
    const saved = localStorage.getItem('bhati_earnings');
    return saved ? JSON.parse(saved) : initialEarningsData;
  });

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('bhati_videos', JSON.stringify(videos));
  }, [videos]);

  useEffect(() => {
    localStorage.setItem('bhati_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('bhati_contestants', JSON.stringify(contestants));
  }, [contestants]);

  useEffect(() => {
    localStorage.setItem('bhati_referrals', JSON.stringify(referrals));
  }, [referrals]);

  useEffect(() => {
    localStorage.setItem('bhati_checklist', JSON.stringify(checklist));
  }, [checklist]);

  useEffect(() => {
    localStorage.setItem('bhati_earnings', JSON.stringify(earnings));
  }, [earnings]);

  const handleResetData = () => {
    if (window.confirm('Reset all demo data back to default strategic setup?')) {
      setVideos(initialVideos);
      setPosts(initialPosts);
      setContestants(initialContestants);
      setReferrals(initialReferrals);
      setChecklist(initialMapsChecklist);
      setEarnings(initialEarningsData);
      localStorage.clear();
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="brand-header">
          <div className="brand-icon">
            <img src="/logo.png" alt="Bhati Fitness Logo" className="brand-logo-img" />
          </div>
          <div>
            <div className="brand-title">BHATI FITNESS</div>
            <div className="brand-subtitle">Growth & Profit Hub</div>
          </div>
        </div>

        <ul className="nav-list">
          <li className="nav-item">
            <button className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>
              <LayoutDashboard size={18} /> Executive Dashboard
            </button>
          </li>
          <li className="nav-item">
            <button className={activeTab === 'content' ? 'active' : ''} onClick={() => setActiveTab('content')}>
              <Video size={18} /> 10 Videos & 10 Posts
            </button>
          </li>
          <li className="nav-item">
            <button className={activeTab === 'contest' ? 'active' : ''} onClick={() => setActiveTab('contest')}>
              <Trophy size={18} /> Creator Challenge
            </button>
          </li>
          <li className="nav-item">
            <button className={activeTab === 'referrals' ? 'active' : ''} onClick={() => setActiveTab('referrals')}>
              <Users size={18} /> 10% Referral Drive
            </button>
          </li>
          <li className="nav-item">
            <button className={activeTab === 'maps' ? 'active' : ''} onClick={() => setActiveTab('maps')}>
              <MapPin size={18} /> Google Maps SEO
            </button>
          </li>
          <li className="nav-item">
            <button className={activeTab === 'earnings' ? 'active' : ''} onClick={() => setActiveTab('earnings')}>
              <DollarSign size={18} /> 10% Commission Hub
            </button>
          </li>
        </ul>

        <div className="sidebar-footer">
          <div className="quick-link-box">
            <div className="quick-link-title">Amar Colony Hub</div>
            <div className="quick-link-btns">
              <a href="https://www.instagram.com/bhati_fitness_official/" target="_blank" rel="noreferrer" className="icon-btn">
                <Instagram size={12} /> Insta
              </a>
              <a href="https://maps.app.goo.gl/Yq6NupKxQjssWB946" target="_blank" rel="noreferrer" className="icon-btn">
                <MapPin size={12} /> Maps
              </a>
            </div>
            <button 
              className="icon-btn" 
              onClick={handleResetData}
              style={{ width: '100%', marginTop: '0.6rem', justifyContent: 'center', opacity: 0.7 }}
            >
              <RotateCcw size={12} /> Reset Data
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="top-bar">
          <div>
            <h1 className="page-title">
              {activeTab === 'dashboard' && '🔥 Executive Growth Dashboard'}
              {activeTab === 'content' && '📹 Content Strategy & Pipeline'}
              {activeTab === 'contest' && '🏆 Viral Creator Challenge Leaderboard'}
              {activeTab === 'referrals' && '👥 10% Member Referral Program'}
              {activeTab === 'maps' && '📍 Google Maps Local SEO Mastery'}
              {activeTab === 'earnings' && '💰 10% Profit Contract Calculator'}
            </h1>
            <p className="page-subtitle">
              Managing Bhati Fitness Centre — Amar Colony, Delhi
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span className="badge badge-posted" style={{ padding: '0.5rem 0.9rem', fontSize: '0.85rem' }}>
              <Sparkles size={14} /> Agency Management Active
            </span>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <Dashboard 
            videos={videos} 
            posts={posts}
            contestants={contestants} 
            referrals={referrals} 
            earnings={earnings} 
            setActiveTab={setActiveTab}
            setIsAddVideoOpen={setIsAddVideoOpen}
          />
        )}

        {activeTab === 'content' && (
          <ContentPlanner 
            videos={videos} 
            setVideos={setVideos} 
            posts={posts} 
            setPosts={setPosts}
            isAddVideoOpen={isAddVideoOpen}
            setIsAddVideoOpen={setIsAddVideoOpen}
          />
        )}

        {activeTab === 'contest' && (
          <ContestLeaderboard 
            contestants={contestants} 
            setContestants={setContestants} 
          />
        )}

        {activeTab === 'referrals' && (
          <ReferralTracker 
            referrals={referrals} 
            setReferrals={setReferrals} 
          />
        )}

        {activeTab === 'maps' && (
          <GoogleMapsChecklist 
            checklist={checklist} 
            setChecklist={setChecklist} 
          />
        )}

        {activeTab === 'earnings' && (
          <EarningsCalculator 
            earnings={earnings} 
            setEarnings={setEarnings} 
          />
        )}
      </main>
    </div>
  );
}
