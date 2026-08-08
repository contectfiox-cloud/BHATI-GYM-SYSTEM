import React, { useState } from 'react';
import { DollarSign, TrendingUp, Calculator, Plus, Calendar, CheckCircle2 } from './Icons';

export default function EarningsCalculator({ earnings, setEarnings }) {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [monthName, setMonthName] = useState('');
  const [revInput, setRevInput] = useState('');

  const growth = earnings.currentMonthlyRevenue - earnings.baselineMonthlyRevenue;
  const currentCommission = (growth * earnings.commissionPercentage) / 100;

  const handleUpdateBaseline = (val) => {
    setEarnings({
      ...earnings,
      baselineMonthlyRevenue: Number(val) || 0
    });
  };

  const handleUpdateCurrent = (val) => {
    setEarnings({
      ...earnings,
      currentMonthlyRevenue: Number(val) || 0
    });
  };

  const handleAddLedger = (e) => {
    e.preventDefault();
    if (!monthName || !revInput) return;

    const totalRev = Number(revInput);
    const newRev = Math.max(0, totalRev - earnings.baselineMonthlyRevenue);
    const comm = (newRev * earnings.commissionPercentage) / 100;

    const entry = {
      month: monthName,
      totalRevenue: totalRev,
      newRevenue: newRev,
      managerCommission: comm,
      status: 'Pending'
    };

    setEarnings({
      ...earnings,
      monthlyLedger: [...earnings.monthlyLedger, entry]
    });

    setMonthName('');
    setRevInput('');
    setIsAddOpen(false);
  };

  return (
    <div className="earnings-view">
      {/* Top Banner */}
      <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(0, 230, 118, 0.12), rgba(255, 42, 75, 0.12))', border: '1px solid rgba(0, 230, 118, 0.3)', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
              <Calculator color="var(--accent-success)" size={26} />
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem' }}>10% Profit Contract & Earnings Hub</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              Contract agreement: You earn <strong>10% of new revenue/profit</strong> generated through your social media & Google Maps marketing.
            </p>
          </div>

          <button className="btn-primary" onClick={() => setIsAddOpen(true)}>
            <Plus size={18} /> Log Monthly Ledger
          </button>
        </div>
      </div>

      {/* Calculator Inputs Card */}
      <div className="glass-card" style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', marginBottom: '1.25rem' }}>
          🧮 Interactive Commission Calculator
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
          <div className="form-group">
            <label>Baseline Monthly Revenue (Before Marketing)</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '12px', top: '10px', color: 'var(--text-muted)' }}>₹</span>
              <input 
                type="number" 
                className="form-control" 
                style={{ paddingLeft: '2rem' }}
                value={earnings.baselineMonthlyRevenue}
                onChange={(e) => handleUpdateBaseline(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Current Monthly Gym Revenue</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '12px', top: '10px', color: 'var(--accent-success)' }}>₹</span>
              <input 
                type="number" 
                className="form-control" 
                style={{ paddingLeft: '2rem', borderColor: 'var(--accent-success)' }}
                value={earnings.currentMonthlyRevenue}
                onChange={(e) => handleUpdateCurrent(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Agreed Contract Commission %</label>
            <input 
              type="number" 
              className="form-control" 
              value={earnings.commissionPercentage}
              disabled
            />
          </div>
        </div>

        {/* Dynamic Calculation Result */}
        <div style={{ background: 'rgba(0,0,0,0.5)', borderRadius: '14px', padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', border: '1px solid var(--border-card)' }}>
          <div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Total New Revenue Generated</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-secondary)' }}>
              +₹{growth.toLocaleString()}
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Your 10% Payout for This Month</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent-success)' }}>
              ₹{currentCommission.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Ledger Table */}
      <div className="glass-card">
        <div className="section-header">
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar color="var(--accent-primary)" /> Monthly Earnings Ledger
          </h3>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th>Total Gym Revenue</th>
                <th>Growth vs Baseline</th>
                <th>Your 10% Commission</th>
                <th>Payout Status</th>
              </tr>
            </thead>
            <tbody>
              {earnings.monthlyLedger.map((row, index) => (
                <tr key={index}>
                  <td style={{ fontWeight: 700 }}>{row.month}</td>
                  <td>₹{row.totalRevenue.toLocaleString()}</td>
                  <td style={{ color: 'var(--accent-secondary)', fontWeight: 600 }}>+₹{row.newRevenue.toLocaleString()}</td>
                  <td style={{ color: 'var(--accent-success)', fontWeight: 800, fontSize: '1.05rem' }}>
                    ₹{row.managerCommission.toLocaleString()}
                  </td>
                  <td>
                    <span className="badge" style={{
                      background: row.status === 'Paid' ? 'rgba(0, 230, 118, 0.15)' : row.status === 'Pending' ? 'rgba(255, 179, 0, 0.15)' : 'rgba(255,255,255,0.06)',
                      color: row.status === 'Paid' ? '#00e676' : row.status === 'Pending' ? '#ffb300' : 'var(--text-muted)'
                    }}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Ledger Modal */}
      {isAddOpen && (
        <div className="modal-overlay" onClick={() => setIsAddOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Log Monthly Gym Revenue</h3>
              <button className="close-btn" onClick={() => setIsAddOpen(false)}>✕</button>
            </div>
            <form onSubmit={handleAddLedger}>
              <div className="form-group">
                <label>Month & Year</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="e.g. September 2026"
                  value={monthName}
                  onChange={(e) => setMonthName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Total Gym Revenue Collected (₹)</label>
                <input 
                  type="number" 
                  className="form-control" 
                  placeholder="e.g. 230000"
                  value={revInput}
                  onChange={(e) => setRevInput(e.target.value)}
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                <button type="button" className="btn-secondary" onClick={() => setIsAddOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Save Entry</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
