"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './topper.css';

const TopperStrategyPage = () => {
    const [search, setSearch] = useState('');
    const [examFilter, setExamFilter] = useState('');
    const [yearFilter, setYearFilter] = useState('');

    const [toppers, setToppers] = useState([]);

    useEffect(() => {
        fetch('/api/admin/toppers').then(r => r.json()).then(setToppers).catch(() => setToppers([]));
    }, []);

    const filteredToppers = toppers.filter(t => {
        const matchSearch = t.name.toLowerCase().includes(search.toLowerCase());
        const matchExam = examFilter === '' || t.exam === examFilter;
        const matchYear = yearFilter === '' || t.year === yearFilter;
        return matchSearch && matchExam && matchYear;
    });

    return (
        <main>
            <section className="page-title-section" style={{ background: "url('/images/success.jpg') center center/cover no-repeat" }}>
                <div className="page-title-container">
                    <h1 className="page-title">Topper's Success Stories</h1>
                </div>
            </section>

            <div className="topper-page-container">
                <p style={{ fontSize: '1.1rem', color: '#666', textAlign: 'center', maxWidth: '1000px', margin: '0 auto 3rem' }}>Learn from the journey of those who have conquered the mountain. Success is not a secret, it's a strategy.</p>

                <div className="topper-features-grid">
                    <div className="feature-card-topper">
                        <h3>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                            Common Topper's Checklist
                        </h3>
                        <ul>
                            <li>
                                <span style={{ color: '#4caf50' }}>✓</span> NCERT Concepts Clarity
                            </li>
                            <li>
                                <span style={{ color: '#4caf50' }}>✓</span> Daily Answer Writing Practice
                            </li>
                            <li>
                                <span style={{ color: '#4caf50' }}>✓</span> Current Affairs (last 18 months)
                            </li>
                            <li>
                                <span style={{ color: '#4caf50' }}>✓</span> At least 10 Full Mock Tests
                            </li>
                            <li style={{ marginBottom: 0 }}>
                                <span style={{ color: '#4caf50' }}>✓</span> Mastery over Optional Subject
                            </li>
                        </ul>
                    </div>
                    <div className="feature-card-topper" style={{ background: '#2c4a6d', color: 'white' }}>
                        <h3 style={{ color: '#ffb606' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                            Motivational Insights
                        </h3>
                        <div className="quote-item" style={{ marginBottom: '1.5rem', fontStyle: 'italic' }}>
                            <p style={{ marginBottom: '0.5rem' }}>"Hard work beats talent when talent doesn't work hard. Consistency is more important than intensity."</p>
                            <small style={{ color: '#ffb606', display: 'block', marginTop: '0.5rem' }}>— Aditya Srivastava (AIR 1, 2024)</small>
                        </div>
                        <div className="quote-item" style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '1.5rem', fontStyle: 'italic' }}>
                            <p style={{ marginBottom: '0.5rem' }}>"Don't fear failure, fear being in the same place as last year. Keep moving forward."</p>
                            <small style={{ color: '#ffb606', display: 'block', marginTop: '0.5rem' }}>— Shreya Shree (BPSC Rank 1)</small>
                        </div>
                    </div>
                </div>

                <div className="filter-section-topper">
                    <div className="filter-group">
                        <label htmlFor="search">Search Topper</label>
                        <input
                            type="text"
                            id="search"
                            placeholder="Enter name..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <div className="filter-group">
                        <label htmlFor="exam">Select Examination</label>
                        <select
                            id="exam"
                            value={examFilter}
                            onChange={(e) => setExamFilter(e.target.value)}
                        >
                            <option value="">All Exams</option>
                            <option value="UPSC">UPSC CSE</option>
                            <option value="MPSC">MPSC</option>
                            <option value="BPSC">BPSC</option>
                        </select>
                    </div>
                    <div className="filter-group">
                        <label htmlFor="year">Select Year</label>
                        <select
                            id="year"
                            value={yearFilter}
                            onChange={(e) => setYearFilter(e.target.value)}
                        >
                            <option value="">All Years</option>
                            <option value="2024">2024</option>
                            <option value="2023">2023</option>
                            <option value="2022">2022</option>
                        </select>
                    </div>
                    <div className="filter-group">
                        <button
                            onClick={() => { setSearch(''); setExamFilter(''); setYearFilter(''); }}
                            style={{
                                padding: '0.6rem 1.5rem',
                                background: '#dc3545',
                                color: 'white',
                                border: 'none',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                height: '42px',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                                transition: 'background 0.3s'
                            }}
                            onMouseOver={(e) => e.target.style.background = '#c82333'}
                            onMouseOut={(e) => e.target.style.background = '#dc3545'}
                        >
                            Clear
                        </button>
                    </div>
                </div>

                <div className="topper-grid">
                    {filteredToppers.length === 0 ? (
                        <p style={{ gridColumn: '1/-1', textAlign: 'center', fontSize: '1.2rem', color: '#666', padding: '3rem' }}>No toppers found for the selected criteria.</p>
                    ) : (
                        filteredToppers.map(topper => (
                            <div key={topper.id} className="topper-card">
                                <div className="topper-image-wrapper">
                                    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                                        <Image
                                            src={topper.image}
                                            alt={topper.name}
                                            fill
                                            style={{ objectFit: 'cover', objectPosition: 'top' }}
                                        />
                                    </div>
                                    <div className="rank-badge">
                                        {topper.rank}
                                    </div>
                                </div>
                                <div className="topper-info">
                                    <h3>{topper.name}</h3>
                                    <div className="topper-meta">
                                        <span><strong>Exam:</strong> {topper.exam}</span>
                                        <span><strong>Year:</strong> {topper.year}</span>
                                    </div>
                                    <p className="topper-summary">
                                        {topper.summary}
                                    </p>
                                    <Link href={`/toppers-strategy/${topper.id}`} className="read-strategy-btn">
                                        Read Full Strategy
                                    </Link>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </main>
    );
};

export default TopperStrategyPage;
