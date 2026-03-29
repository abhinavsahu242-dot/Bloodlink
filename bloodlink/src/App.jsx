import { useState, useEffect, useCallback } from "react";

// ─── Data ──────────────────────────────────────────────────────────────────────
const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const CITIES = ["Chennai", "Vellore", "Bengaluru", "Mumbai", "Delhi", "Hyderabad", "Pune", "Kochi", "Coimbatore", "Madurai"];

const SEED_DONORS = [
  { id: 1, name: "Arjun Mehta", bloodGroup: "O+", city: "Chennai", phone: "98400-11111", available: true, donated: 4, lastDonated: "2024-10-12" },
  { id: 2, name: "Priya Sharma", bloodGroup: "A+", city: "Vellore", phone: "98400-22222", available: true, donated: 2, lastDonated: "2024-12-01" },
  { id: 3, name: "Karan Nair", bloodGroup: "B-", city: "Bengaluru", phone: "98400-33333", available: false, donated: 7, lastDonated: "2025-01-20" },
  { id: 4, name: "Meera Iyer", bloodGroup: "AB+", city: "Chennai", phone: "98400-44444", available: true, donated: 1, lastDonated: "2024-09-15" },
  { id: 5, name: "Siddharth Roy", bloodGroup: "O-", city: "Mumbai", phone: "98400-55555", available: true, donated: 5, lastDonated: "2024-11-30" },
  { id: 6, name: "Divya Pillai", bloodGroup: "A-", city: "Kochi", phone: "98400-66666", available: false, donated: 3, lastDonated: "2025-02-10" },
  { id: 7, name: "Rahul Verma", bloodGroup: "B+", city: "Delhi", phone: "98400-77777", available: true, donated: 6, lastDonated: "2024-08-22" },
  { id: 8, name: "Sneha Patel", bloodGroup: "O+", city: "Pune", phone: "98400-88888", available: true, donated: 2, lastDonated: "2025-01-05" },
  { id: 9, name: "Aarav Singh", bloodGroup: "AB-", city: "Hyderabad", phone: "98400-99999", available: true, donated: 9, lastDonated: "2024-07-11" },
  { id: 10, name: "Lakshmi Babu", bloodGroup: "A+", city: "Coimbatore", phone: "98400-10101", available: false, donated: 0, lastDonated: null },
];

// ─── Icons (SVG inline) ────────────────────────────────────────────────────────
const Icon = ({ name, size = 18 }) => {
  const icons = {
    drop: <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 7.52 2 14c0 3.87 3.13 7 7 7h6c3.87 0 7-3.13 7-7 0-6.48-4.48-12-10-12zm0 17c-2.76 0-5-2.24-5-5 0-3.53 2.5-7.41 5-10.05 2.5 2.64 5 6.52 5 10.05 0 2.76-2.24 5-5 5z"/></svg>,
    search: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
    alert: <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L1 21h22L12 2zm0 3.5L20.5 19h-17L12 5.5zM11 10v4h2v-4h-2zm0 6v2h2v-2h-2z"/></svg>,
    user: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>,
    pin: <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>,
    phone: <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
    close: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    heart: <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>,
    filter: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    send: <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>,
    star: <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
    menu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  };
  return icons[name] || null;
};

// ─── Styles (injected once) ────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --crimson: #C0152A;
    --crimson-light: #E8192F;
    --crimson-dark: #8B0000;
    --cream: #FDF6F0;
    --warm-white: #FFFAF8;
    --charcoal: #1C1C1E;
    --slate: #3A3A3C;
    --muted: #8E8E93;
    --border: #E5DDD8;
    --green: #34C759;
    --amber: #FF9500;
    --card-shadow: 0 2px 20px rgba(192,21,42,0.08);
    --hover-shadow: 0 8px 40px rgba(192,21,42,0.18);
    --radius: 16px;
    --radius-sm: 10px;
  }

  body { font-family: 'DM Sans', sans-serif; background: var(--cream); color: var(--charcoal); }

  .app { min-height: 100vh; }

  /* NAV */
  .nav {
    background: var(--charcoal);
    padding: 0 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 64px;
    position: sticky;
    top: 0;
    z-index: 100;
    border-bottom: 2px solid var(--crimson);
  }
  .nav-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    font-weight: 900;
    color: white;
    letter-spacing: -0.5px;
  }
  .nav-brand .drop-icon { color: var(--crimson-light); animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.15)} }
  .nav-tabs {
    display: flex;
    gap: 4px;
    background: rgba(255,255,255,0.07);
    border-radius: 10px;
    padding: 4px;
  }
  .nav-tab {
    padding: 8px 18px;
    border-radius: 8px;
    border: none;
    background: transparent;
    color: rgba(255,255,255,0.6);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    gap: 7px;
    white-space: nowrap;
  }
  .nav-tab:hover { color: white; }
  .nav-tab.active { background: var(--crimson); color: white; }
  .nav-emergency {
    background: var(--crimson);
    color: white;
    border: none;
    border-radius: 8px;
    padding: 9px 18px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 7px;
    animation: glow 2s infinite;
    transition: transform 0.15s;
  }
  .nav-emergency:hover { transform: scale(1.04); }
  @keyframes glow { 0%,100%{box-shadow:0 0 0 0 rgba(192,21,42,0)} 50%{box-shadow:0 0 0 6px rgba(192,21,42,0.3)} }

  /* HERO */
  .hero {
    background: linear-gradient(135deg, var(--charcoal) 0%, #2D0A0F 60%, #4A0818 100%);
    padding: 64px 24px 80px;
    text-align: center;
    position: relative;
    overflow: hidden;
  }
  .hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 30% 50%, rgba(192,21,42,0.25) 0%, transparent 60%),
                radial-gradient(ellipse at 80% 20%, rgba(192,21,42,0.15) 0%, transparent 50%);
  }
  .hero-content { position: relative; z-index: 1; max-width: 700px; margin: 0 auto; }
  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(192,21,42,0.3);
    border: 1px solid rgba(192,21,42,0.5);
    color: #FF6B7A;
    padding: 6px 16px;
    border-radius: 100px;
    font-size: 13px;
    font-weight: 500;
    margin-bottom: 24px;
    letter-spacing: 0.5px;
  }
  .hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(36px, 6vw, 68px);
    font-weight: 900;
    color: white;
    line-height: 1.1;
    margin-bottom: 20px;
  }
  .hero h1 em { color: var(--crimson-light); font-style: normal; }
  .hero p {
    color: rgba(255,255,255,0.65);
    font-size: 17px;
    line-height: 1.7;
    max-width: 520px;
    margin: 0 auto 36px;
  }
  .hero-stats {
    display: flex;
    justify-content: center;
    gap: 40px;
    flex-wrap: wrap;
  }
  .stat { text-align: center; }
  .stat-num {
    font-family: 'Playfair Display', serif;
    font-size: 32px;
    font-weight: 900;
    color: var(--crimson-light);
  }
  .stat-label { color: rgba(255,255,255,0.5); font-size: 12px; letter-spacing: 1px; text-transform: uppercase; }

  /* MAIN CONTENT */
  .main { max-width: 1200px; margin: 0 auto; padding: 40px 20px 60px; }

  /* SEARCH BAR */
  .search-wrap {
    background: white;
    border-radius: var(--radius);
    padding: 24px;
    box-shadow: var(--card-shadow);
    margin-bottom: 32px;
    border: 1px solid var(--border);
  }
  .search-title {
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .search-row {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
  }
  .search-field {
    flex: 1;
    min-width: 160px;
    position: relative;
  }
  .search-field label {
    display: block;
    font-size: 12px;
    font-weight: 600;
    color: var(--slate);
    margin-bottom: 6px;
    letter-spacing: 0.3px;
  }
  .search-field input,
  .search-field select {
    width: 100%;
    padding: 11px 14px;
    border: 1.5px solid var(--border);
    border-radius: var(--radius-sm);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: var(--charcoal);
    background: var(--warm-white);
    transition: border-color 0.2s;
    outline: none;
    -webkit-appearance: none;
  }
  .search-field input:focus,
  .search-field select:focus { border-color: var(--crimson); }
  .search-btn {
    align-self: flex-end;
    padding: 11px 28px;
    background: var(--crimson);
    color: white;
    border: none;
    border-radius: var(--radius-sm);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: all 0.2s;
    white-space: nowrap;
  }
  .search-btn:hover { background: var(--crimson-dark); transform: translateY(-1px); }

  .avail-filter {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 16px;
    flex-wrap: wrap;
  }
  .avail-filter span { font-size: 13px; color: var(--muted); }
  .filter-chip {
    padding: 6px 16px;
    border-radius: 100px;
    border: 1.5px solid var(--border);
    background: transparent;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    color: var(--slate);
    cursor: pointer;
    transition: all 0.2s;
  }
  .filter-chip.active { background: var(--crimson); color: white; border-color: var(--crimson); }
  .filter-chip:hover:not(.active) { border-color: var(--crimson); color: var(--crimson); }

  /* RESULTS HEADER */
  .results-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    flex-wrap: wrap;
    gap: 12px;
  }
  .results-header h2 {
    font-family: 'Playfair Display', serif;
    font-size: 24px;
    color: var(--charcoal);
  }
  .results-count {
    font-size: 13px;
    color: var(--muted);
    background: var(--border);
    padding: 4px 12px;
    border-radius: 100px;
  }

  /* DONOR GRID */
  .donor-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 20px;
  }

  /* DONOR CARD */
  .donor-card {
    background: white;
    border-radius: var(--radius);
    border: 1px solid var(--border);
    padding: 22px;
    box-shadow: var(--card-shadow);
    transition: all 0.25s;
    position: relative;
    overflow: hidden;
    animation: fadeSlideIn 0.4s both;
  }
  @keyframes fadeSlideIn { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
  .donor-card::before {
    content:'';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: var(--crimson);
    transform: scaleX(0);
    transition: transform 0.25s;
    transform-origin: left;
  }
  .donor-card:hover { box-shadow: var(--hover-shadow); transform: translateY(-3px); }
  .donor-card:hover::before { transform: scaleX(1); }
  .donor-card-head { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 16px; }
  .blood-badge {
    width: 52px;
    height: 52px;
    border-radius: 14px;
    background: linear-gradient(135deg, var(--crimson-dark), var(--crimson-light));
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Playfair Display', serif;
    font-size: 18px;
    font-weight: 900;
    color: white;
    flex-shrink: 0;
    box-shadow: 0 4px 14px rgba(192,21,42,0.35);
  }
  .donor-info { flex: 1; }
  .donor-name {
    font-weight: 600;
    font-size: 16px;
    color: var(--charcoal);
    margin-bottom: 4px;
  }
  .donor-city {
    font-size: 13px;
    color: var(--muted);
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .avail-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 10px;
    border-radius: 100px;
    font-size: 12px;
    font-weight: 600;
    margin-top: 6px;
  }
  .avail-pill.yes { background: rgba(52,199,89,0.12); color: var(--green); }
  .avail-pill.no { background: rgba(142,142,147,0.12); color: var(--muted); }
  .avail-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    display: inline-block;
  }
  .avail-pill.yes .avail-dot { background: var(--green); animation: blink 1.5s infinite; }
  .avail-pill.no .avail-dot { background: var(--muted); }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

  .donor-meta {
    display: flex;
    gap: 8px;
    margin-bottom: 16px;
    flex-wrap: wrap;
  }
  .donor-meta-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: var(--slate);
    background: var(--cream);
    padding: 6px 12px;
    border-radius: 8px;
    flex: 1;
    min-width: 0;
  }
  .donor-meta-item svg { color: var(--crimson); flex-shrink: 0; }
  .donor-card-footer { display: flex; gap: 10px; }
  .btn-contact {
    flex: 1;
    padding: 10px;
    background: var(--crimson);
    color: white;
    border: none;
    border-radius: var(--radius-sm);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }
  .btn-contact:hover { background: var(--crimson-dark); }
  .btn-toggle {
    padding: 10px 14px;
    background: var(--cream);
    color: var(--slate);
    border: 1.5px solid var(--border);
    border-radius: var(--radius-sm);
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    white-space: nowrap;
  }
  .btn-toggle:hover { border-color: var(--crimson); color: var(--crimson); }
  .donation-count {
    position: absolute;
    top: 16px;
    right: 16px;
    background: var(--cream);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 4px 10px;
    font-size: 12px;
    font-weight: 600;
    color: var(--muted);
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .donation-count svg { color: var(--crimson-light); }

  /* EMPTY STATE */
  .empty-state {
    text-align: center;
    padding: 64px 24px;
    color: var(--muted);
    grid-column: 1/-1;
  }
  .empty-state svg { color: var(--border); margin-bottom: 16px; }
  .empty-state h3 { font-size: 18px; color: var(--slate); margin-bottom: 8px; }

  /* REGISTER FORM */
  .form-wrap {
    max-width: 680px;
    margin: 0 auto;
  }
  .form-card {
    background: white;
    border-radius: var(--radius);
    padding: 36px;
    box-shadow: var(--card-shadow);
    border: 1px solid var(--border);
  }
  .form-card h2 {
    font-family: 'Playfair Display', serif;
    font-size: 28px;
    color: var(--charcoal);
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .form-card h2 svg { color: var(--crimson); }
  .form-subtitle { color: var(--muted); font-size: 14px; margin-bottom: 28px; }
  .form-row { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 16px; }
  .form-group { flex: 1; min-width: 200px; display: flex; flex-direction: column; gap: 6px; }
  .form-group.full { min-width: 100%; }
  .form-group label { font-size: 13px; font-weight: 600; color: var(--slate); }
  .form-group input,
  .form-group select,
  .form-group textarea {
    padding: 12px 14px;
    border: 1.5px solid var(--border);
    border-radius: var(--radius-sm);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: var(--charcoal);
    background: var(--warm-white);
    outline: none;
    transition: border-color 0.2s;
    -webkit-appearance: none;
  }
  .form-group input:focus,
  .form-group select:focus,
  .form-group textarea:focus { border-color: var(--crimson); background: white; }
  .form-group input.error,
  .form-group select.error { border-color: var(--crimson); background: rgba(192,21,42,0.04); }
  .field-error { font-size: 12px; color: var(--crimson); }
  .form-group textarea { resize: vertical; min-height: 90px; }
  .form-submit {
    width: 100%;
    padding: 14px;
    background: var(--crimson);
    color: white;
    border: none;
    border-radius: var(--radius-sm);
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 8px;
    transition: all 0.2s;
    letter-spacing: 0.3px;
  }
  .form-submit:hover { background: var(--crimson-dark); transform: translateY(-1px); }

  /* SUCCESS TOAST */
  .toast {
    position: fixed;
    bottom: 24px;
    right: 24px;
    background: var(--charcoal);
    color: white;
    padding: 14px 20px;
    border-radius: var(--radius-sm);
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 14px;
    font-weight: 500;
    box-shadow: 0 8px 32px rgba(0,0,0,0.3);
    z-index: 999;
    animation: slideUp 0.3s ease;
    border-left: 4px solid var(--green);
    max-width: 340px;
  }
  .toast.error { border-left-color: var(--crimson); }
  @keyframes slideUp { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }
  .toast-icon { color: var(--green); }
  .toast.error .toast-icon { color: var(--crimson-light); }

  /* EMERGENCY SECTION */
  .emergency-banner {
    background: linear-gradient(135deg, #8B0000, var(--crimson));
    border-radius: var(--radius);
    padding: 28px;
    margin-bottom: 28px;
    display: flex;
    align-items: center;
    gap: 20px;
    box-shadow: 0 4px 24px rgba(192,21,42,0.3);
  }
  .emergency-icon {
    width: 56px;
    height: 56px;
    background: rgba(255,255,255,0.15);
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    flex-shrink: 0;
    animation: pulse 1.5s infinite;
  }
  .emergency-banner h3 { color: white; font-size: 20px; font-weight: 700; margin-bottom: 4px; }
  .emergency-banner p { color: rgba(255,255,255,0.75); font-size: 14px; }

  /* URGENCY RADIO */
  .urgency-row { display: flex; gap: 10px; flex-wrap: wrap; }
  .urgency-opt { position: relative; }
  .urgency-opt input { position: absolute; opacity: 0; width: 0; height: 0; }
  .urgency-opt label {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 9px 16px;
    border: 1.5px solid var(--border);
    border-radius: 8px;
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
    transition: all 0.2s;
    color: var(--slate);
  }
  .urgency-opt input:checked + label {
    border-color: var(--crimson);
    background: rgba(192,21,42,0.07);
    color: var(--crimson);
    font-weight: 600;
  }
  .urgency-dot { width: 10px; height: 10px; border-radius: 50%; }
  .u-critical .urgency-dot { background: #FF3B30; }
  .u-urgent .urgency-dot { background: var(--amber); }
  .u-normal .urgency-dot { background: var(--green); }

  /* RESPONSIVE */
  @media (max-width: 640px) {
    .nav-tabs { display: none; }
    .hero { padding: 40px 16px 56px; }
    .hero-stats { gap: 24px; }
    .main { padding: 24px 12px 48px; }
    .form-card { padding: 24px 18px; }
    .emergency-banner { flex-direction: column; text-align: center; }
    .search-row { flex-direction: column; }
    .search-btn { width: 100%; justify-content: center; }
  }

  /* SECTION TABS (mobile bottom nav) */
  .mobile-nav {
    display: none;
    position: fixed;
    bottom: 0; left: 0; right: 0;
    background: var(--charcoal);
    border-top: 1px solid rgba(255,255,255,0.1);
    z-index: 100;
    padding: 0 8px 4px;
  }
  @media (max-width: 640px) { .mobile-nav { display: flex; } }
  .mobile-nav-btn {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    padding: 8px 4px;
    background: none;
    border: none;
    color: rgba(255,255,255,0.45);
    font-family: 'DM Sans', sans-serif;
    font-size: 10px;
    cursor: pointer;
    transition: color 0.2s;
  }
  .mobile-nav-btn.active { color: var(--crimson-light); }
  @media (max-width: 640px) { body { padding-bottom: 70px; } }
`;

// ─── Toast Component ───────────────────────────────────────────────────────────
const Toast = ({ msg, type, onDone }) => {
  useEffect(() => {
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className={`toast ${type === "error" ? "error" : ""}`}>
      <span className="toast-icon"><Icon name={type === "error" ? "alert" : "check"} size={18} /></span>
      {msg}
    </div>
  );
};

// ─── Donor Card ────────────────────────────────────────────────────────────────
const DonorCard = ({ donor, onToggle, animDelay }) => (
  <div className="donor-card" style={{ animationDelay: `${animDelay * 0.06}s` }}>
    <div className="donation-count">
      <Icon name="heart" size={12} />
      {donor.donated}x
    </div>
    <div className="donor-card-head">
      <div className="blood-badge">{donor.bloodGroup}</div>
      <div className="donor-info">
        <div className="donor-name">{donor.name}</div>
        <div className="donor-city"><Icon name="pin" size={13} />{donor.city}</div>
        <span className={`avail-pill ${donor.available ? "yes" : "no"}`}>
          <span className="avail-dot" />
          {donor.available ? "Available" : "Unavailable"}
        </span>
      </div>
    </div>
    <div className="donor-meta">
      <div className="donor-meta-item">
        <Icon name="phone" size={14} />
        <span style={{ fontSize: 12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{donor.phone}</span>
      </div>
      {donor.lastDonated && (
        <div className="donor-meta-item">
          <Icon name="heart" size={14} />
          <span style={{ fontSize: 12 }}>Last: {donor.lastDonated}</span>
        </div>
      )}
    </div>
    <div className="donor-card-footer">
      <button className="btn-contact">
        <Icon name="phone" size={14} /> Contact
      </button>
      <button className="btn-toggle" onClick={() => onToggle(donor.id)}>
        {donor.available ? "Mark Busy" : "Mark Free"}
      </button>
    </div>
  </div>
);

// ─── Search / Browse View ──────────────────────────────────────────────────────
const SearchView = ({ donors, setDonors }) => {
  const [bg, setBg] = useState("");
  const [city, setCity] = useState("");
  const [avail, setAvail] = useState("all");
  const [filtered, setFiltered] = useState(donors);

  const runSearch = useCallback(() => {
    let res = donors;
    if (bg) res = res.filter(d => d.bloodGroup === bg);
    if (city) res = res.filter(d => d.city === city);
    if (avail === "available") res = res.filter(d => d.available);
    if (avail === "unavailable") res = res.filter(d => !d.available);
    setFiltered(res);
  }, [donors, bg, city, avail]);

  useEffect(() => { runSearch(); }, [runSearch]);

  const toggleAvailability = (id) => {
    setDonors(prev => prev.map(d => d.id === id ? { ...d, available: !d.available } : d));
  };

  return (
    <>
      <div className="search-wrap">
        <div className="search-title"><Icon name="filter" size={14} /> Filter Donors</div>
        <div className="search-row">
          <div className="search-field">
            <label>Blood Group</label>
            <select value={bg} onChange={e => setBg(e.target.value)}>
              <option value="">All Groups</option>
              {BLOOD_GROUPS.map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
          <div className="search-field">
            <label>City</label>
            <select value={city} onChange={e => setCity(e.target.value)}>
              <option value="">All Cities</option>
              {CITIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <button className="search-btn" onClick={runSearch}>
            <Icon name="search" size={16} /> Search
          </button>
        </div>
        <div className="avail-filter">
          <span>Availability:</span>
          {["all", "available", "unavailable"].map(v => (
            <button key={v} className={`filter-chip ${avail === v ? "active" : ""}`} onClick={() => setAvail(v)}>
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="results-header">
        <h2>Donors</h2>
        <span className="results-count">{filtered.length} found</span>
      </div>

      <div className="donor-grid">
        {filtered.length === 0
          ? <div className="empty-state">
              <Icon name="search" size={48} />
              <h3>No donors found</h3>
              <p>Try adjusting your filters or search criteria</p>
            </div>
          : filtered.map((d, i) => (
              <DonorCard key={d.id} donor={d} onToggle={toggleAvailability} animDelay={i} />
            ))
        }
      </div>
    </>
  );
};

// ─── Register View ─────────────────────────────────────────────────────────────
const RegisterView = ({ onRegister }) => {
  const [form, setForm] = useState({ name: "", phone: "", bloodGroup: "", city: "" });
  const [errors, setErrors] = useState({});

  const set = (k, v) => { setForm(p => ({ ...p, [k]: v })); setErrors(p => ({ ...p, [k]: "" })); };

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = "Enter a valid full name";
    if (!/^[\d\s\-+]{8,}$/.test(form.phone)) e.phone = "Enter a valid phone number";
    if (!form.bloodGroup) e.bloodGroup = "Select your blood group";
    if (!form.city) e.city = "Select your city";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!validate()) return;
    onRegister({
      id: Date.now(),
      ...form,
      available: true,
      donated: 0,
      lastDonated: null,
    });
    setForm({ name: "", phone: "", bloodGroup: "", city: "" });
  };

  const field = (key, label, type = "text", placeholder = "") => (
    <div className="form-group">
      <label>{label}</label>
      <input
        type={type}
        value={form[key]}
        placeholder={placeholder}
        className={errors[key] ? "error" : ""}
        onChange={e => set(key, e.target.value)}
      />
      {errors[key] && <span className="field-error">{errors[key]}</span>}
    </div>
  );

  return (
    <div className="form-wrap">
      <div className="form-card">
        <h2><Icon name="drop" size={26} /> Register as Donor</h2>
        <p className="form-subtitle">Join our community and help save lives. Your blood donation can make all the difference.</p>
        <div className="form-row">
          {field("name", "Full Name", "text", "e.g. Priya Sharma")}
          {field("phone", "Phone Number", "tel", "e.g. 98400-12345")}
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Blood Group</label>
            <select value={form.bloodGroup} className={errors.bloodGroup ? "error" : ""} onChange={e => set("bloodGroup", e.target.value)}>
              <option value="">Select blood group</option>
              {BLOOD_GROUPS.map(g => <option key={g}>{g}</option>)}
            </select>
            {errors.bloodGroup && <span className="field-error">{errors.bloodGroup}</span>}
          </div>
          <div className="form-group">
            <label>City</label>
            <select value={form.city} className={errors.city ? "error" : ""} onChange={e => set("city", e.target.value)}>
              <option value="">Select city</option>
              {CITIES.map(c => <option key={c}>{c}</option>)}
            </select>
            {errors.city && <span className="field-error">{errors.city}</span>}
          </div>
        </div>
        <button className="form-submit" onClick={submit}>
          <Icon name="plus" size={16} /> Register as Donor
        </button>
      </div>
    </div>
  );
};

// ─── Emergency Request View ────────────────────────────────────────────────────
const EmergencyView = ({ onSend }) => {
  const [form, setForm] = useState({ patient: "", hospital: "", bloodGroup: "", units: "1", urgency: "urgent", contact: "", notes: "" });
  const [errors, setErrors] = useState({});

  const set = (k, v) => { setForm(p => ({ ...p, [k]: v })); setErrors(p => ({ ...p, [k]: "" })); };

  const validate = () => {
    const e = {};
    if (!form.patient.trim()) e.patient = "Patient name required";
    if (!form.hospital.trim()) e.hospital = "Hospital name required";
    if (!form.bloodGroup) e.bloodGroup = "Blood group required";
    if (!/^[\d\s\-+]{8,}$/.test(form.contact)) e.contact = "Valid contact number required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!validate()) return;
    onSend(form);
    setForm({ patient: "", hospital: "", bloodGroup: "", units: "1", urgency: "urgent", contact: "", notes: "" });
  };

  const tf = (key, label, placeholder = "") => (
    <div className="form-group">
      <label>{label}</label>
      <input value={form[key]} placeholder={placeholder} className={errors[key] ? "error" : ""} onChange={e => set(key, e.target.value)} />
      {errors[key] && <span className="field-error">{errors[key]}</span>}
    </div>
  );

  return (
    <div className="form-wrap">
      <div className="emergency-banner">
        <div className="emergency-icon"><Icon name="alert" size={28} /></div>
        <div>
          <h3>Emergency Blood Request</h3>
          <p>Fill this form and we'll alert available donors in your area immediately.</p>
        </div>
      </div>

      <div className="form-card">
        <h2><Icon name="alert" size={24} /> Request Details</h2>
        <p className="form-subtitle">Please provide accurate information for a faster response.</p>

        <div className="form-row">
          {tf("patient", "Patient Name", "e.g. Ravi Kumar")}
          {tf("hospital", "Hospital / Location", "e.g. CMC Vellore")}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Blood Group Needed</label>
            <select value={form.bloodGroup} className={errors.bloodGroup ? "error" : ""} onChange={e => set("bloodGroup", e.target.value)}>
              <option value="">Select</option>
              {BLOOD_GROUPS.map(g => <option key={g}>{g}</option>)}
            </select>
            {errors.bloodGroup && <span className="field-error">{errors.bloodGroup}</span>}
          </div>
          <div className="form-group">
            <label>Units Required</label>
            <select value={form.units} onChange={e => set("units", e.target.value)}>
              {["1","2","3","4","5+"].map(u => <option key={u}>{u}</option>)}
            </select>
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: 16 }}>
          <label>Urgency Level</label>
          <div className="urgency-row">
            {[["critical","🔴 Critical","u-critical"],["urgent","🟡 Urgent","u-urgent"],["normal","🟢 Planned","u-normal"]].map(([v, lbl, cls]) => (
              <div className={`urgency-opt ${cls}`} key={v}>
                <input type="radio" id={`u-${v}`} name="urgency" checked={form.urgency === v} onChange={() => set("urgency", v)} />
                <label htmlFor={`u-${v}`}><span className="urgency-dot" />{lbl}</label>
              </div>
            ))}
          </div>
        </div>

        <div className="form-row">
          {tf("contact", "Contact Number", "Your reachable number")}
        </div>

        <div className="form-group full" style={{ marginBottom: 16 }}>
          <label>Additional Notes (optional)</label>
          <textarea value={form.notes} placeholder="Any special instructions or additional info..." onChange={e => set("notes", e.target.value)} />
        </div>

        <button className="form-submit" onClick={submit}>
          <Icon name="send" size={16} /> Send Emergency Request
        </button>
      </div>
    </div>
  );
};

// ─── App Root ──────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("search");
  const [donors, setDonors] = useState(SEED_DONORS);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = "success") => setToast({ msg, type });

  const handleRegister = (donor) => {
    setDonors(prev => [{ ...donor }, ...prev]);
    showToast("You're now registered as a donor! 🎉");
    setTab("search");
  };

  const handleEmergency = () => {
    showToast("Emergency request sent! Donors are being alerted. 🚨");
    setTab("search");
  };

  const TABS = [
    { id: "search", label: "Find Donors", icon: "search" },
    { id: "register", label: "Register", icon: "user" },
    { id: "emergency", label: "Emergency", icon: "alert" },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {/* NAV */}
        <nav className="nav">
          <div className="nav-brand">
            <span className="drop-icon"><Icon name="drop" size={22} /></span>
            BloodLink
          </div>
          <div className="nav-tabs">
            {TABS.map(t => (
              <button key={t.id} className={`nav-tab ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
                <Icon name={t.icon} size={15} /> {t.label}
              </button>
            ))}
          </div>
          <button className="nav-emergency" onClick={() => setTab("emergency")}>
            <Icon name="alert" size={15} /> Emergency
          </button>
        </nav>

        {/* HERO */}
        {tab === "search" && (
          <section className="hero">
            <div className="hero-content">
              <div className="hero-badge"><Icon name="drop" size={13} /> Connecting Lives</div>
              <h1>Every Drop <em>Counts.</em><br />Be Someone's Hero.</h1>
              <p>Find verified blood donors near you in seconds. Register, search, and respond to emergencies — all in one place.</p>
              <div className="hero-stats">
                <div className="stat"><div className="stat-num">{donors.length}</div><div className="stat-label">Donors</div></div>
                <div className="stat"><div className="stat-num">{donors.filter(d => d.available).length}</div><div className="stat-label">Available Now</div></div>
                <div className="stat"><div className="stat-num">{CITIES.length}</div><div className="stat-label">Cities</div></div>
                <div className="stat"><div className="stat-num">{donors.reduce((s, d) => s + d.donated, 0)}</div><div className="stat-label">Donations</div></div>
              </div>
            </div>
          </section>
        )}

        {/* MAIN */}
        <main className="main">
          {tab === "search" && <SearchView donors={donors} setDonors={setDonors} />}
          {tab === "register" && <RegisterView onRegister={handleRegister} />}
          {tab === "emergency" && <EmergencyView onSend={handleEmergency} />}
        </main>

        {/* MOBILE NAV */}
        <nav className="mobile-nav">
          {TABS.map(t => (
            <button key={t.id} className={`mobile-nav-btn ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
              <Icon name={t.icon} size={20} />
              {t.label}
            </button>
          ))}
        </nav>

        {/* TOAST */}
        {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
      </div>
    </>
  );
}