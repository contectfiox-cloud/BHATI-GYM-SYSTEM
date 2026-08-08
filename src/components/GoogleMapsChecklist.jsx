import React from 'react';
import { MapPin, CheckSquare, Star, ExternalLink, MessageCircle } from './Icons';

export default function GoogleMapsChecklist({ checklist, setChecklist }) {
  const toggleCheck = (id) => {
    setChecklist(checklist.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  const completedCount = checklist.filter(c => c.completed).length;
  const progressPercent = Math.round((completedCount / checklist.length) * 100);

  return (
    <div className="maps-view">
      {/* Header card */}
      <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(255, 42, 75, 0.12), rgba(0, 229, 255, 0.1))', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
              <MapPin color="var(--accent-primary)" size={26} />
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem' }}>Google Maps Local SEO Ranker</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              Optimize Bhati Fitness Centre on Google Maps to rank #1 when people search "gym near me in Amar Colony".
            </p>
          </div>

          <a 
            href="https://maps.app.goo.gl/Yq6NupKxQjssWB946" 
            target="_blank" 
            rel="noreferrer" 
            className="btn-primary"
          >
            Open Live Google Maps <ExternalLink size={16} />
          </a>
        </div>

        {/* Progress Bar */}
        <div style={{ marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: 600 }}>
            <span>Optimization Progress</span>
            <span style={{ color: 'var(--accent-primary)' }}>{progressPercent}% Complete ({completedCount}/{checklist.length})</span>
          </div>
          <div style={{ height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progressPercent}%`, background: 'var(--accent-gradient)', transition: 'width 0.4s ease' }}></div>
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
        {/* Checklist */}
        <div className="glass-card">
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckSquare color="var(--accent-success)" /> Local SEO Optimization Steps
          </h3>
          <div>
            {checklist.map((item) => (
              <div 
                key={item.id} 
                className={`checklist-item ${item.completed ? 'completed' : ''}`}
                onClick={() => toggleCheck(item.id)}
                style={{ cursor: 'pointer' }}
              >
                <input 
                  type="checkbox" 
                  checked={item.completed} 
                  onChange={() => {}} 
                  className="checklist-checkbox"
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{item.task}</div>
                  <span className="badge" style={{ marginTop: '0.3rem', fontSize: '0.72rem', background: 'rgba(255,255,255,0.05)' }}>
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sample Templates & Copy */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Review Request Script */}
          <div className="glass-card">
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Star color="#ffd700" size={20} /> Review Request Script (WhatsApp)
            </h3>
            <div style={{ background: 'rgba(0,0,0,0.4)', padding: '1rem', borderRadius: '10px', fontSize: '0.85rem', lineHeight: 1.5, border: '1px solid var(--border-card)' }}>
              "Hi [Member Name]! 💪 Thank you for working out with us at Bhati Fitness Centre. Could you spare 30 seconds to drop us a 5-star review on Google? It helps our gym family grow! Drop review here: https://maps.app.goo.gl/Yq6NupKxQjssWB946 Thank you!"
            </div>
          </div>

          {/* Business Description Copy */}
          <div className="glass-card">
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MessageCircle color="var(--accent-secondary)" size={20} /> Optimized Business Description
            </h3>
            <div style={{ background: 'rgba(0,0,0,0.4)', padding: '1rem', borderRadius: '10px', fontSize: '0.85rem', lineHeight: 1.5, border: '1px solid var(--border-card)' }}>
              "Bhati Fitness Centre in Amar Colony is your ultimate destination for strength training, body building, and weight loss. Equipped with modern machines, expert personal trainers, and a supportive community. Join us today to crush your fitness goals!"
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
