"use client";
import React, { useState } from 'react';

const CurrentAffairsPage = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const categories = [
        { id: 'all', label: 'All' },
        { id: 'economy', label: 'Economy' },
        { id: 'politics', label: 'Politics' },
        { id: 'international', label: 'International' },
        { id: 'environment', label: 'Environment' },
        { id: 'science', label: 'Science & Tech' },
    ];

    const articles = [
        {
            category: 'Economy',
            icon: '📊',
            importance: 'High Importance',
            importanceClass: 'high',
            title: 'Economic Survey 2024 - Key Highlights',
            description: 'Major economic indicators and growth projections for India in 2024 with implications for exam preparation',
            date: 'Jan 22, 2024',
            catId: 'economy'
        },
        {
            category: 'International Relations',
            icon: '🌍',
            importance: 'High Importance',
            importanceClass: 'high',
            title: 'International Relations: India-China Border Updates',
            description: 'Latest developments in India-China relations and border management strategies',
            date: 'Jan 20, 2024',
            catId: 'international'
        },
        {
            category: 'Politics',
            icon: '🏛️',
            importance: 'Medium Importance',
            importanceClass: 'medium',
            title: 'Supreme Court Verdict on Electoral Bonds',
            description: 'Analysis of the landmark judgment and its implications on political funding transparency',
            date: 'Jan 18, 2024',
            catId: 'politics'
        },
        {
            category: 'Environment',
            icon: '🌱',
            importance: 'High Importance',
            importanceClass: 'high',
            title: 'Climate Change: COP28 Outcomes and India\'s Role',
            description: 'Key decisions from COP28 summit and India\'s commitments towards climate action',
            date: 'Jan 15, 2024',
            catId: 'environment'
        },
        {
            category: 'Science & Tech',
            icon: '🔬',
            importance: 'Medium Importance',
            importanceClass: 'medium',
            title: 'Artificial Intelligence: New Regulations and Ethics',
            description: 'Government\'s approach to AI regulation and ethical considerations for technology governance',
            date: 'Jan 12, 2024',
            catId: 'science'
        },
        {
            category: 'Economy',
            icon: '💰',
            importance: 'Medium Importance',
            importanceClass: 'medium',
            title: 'RBI Monetary Policy: Interest Rate Decisions',
            description: 'Reserve Bank\'s latest policy stance and its impact on inflation and economic growth',
            date: 'Jan 10, 2024',
            catId: 'economy'
        }
    ];

    const filteredArticles = activeCategory === 'all'
        ? articles
        : articles.filter(article => article.catId === activeCategory);

    return (
        <main>
            <section className="page-title-section" style={{ background: "url('/images/current.png') center center/cover no-repeat" }}>
                <div className="page-title-container">
                    <h1 className="page-title">Current Affairs</h1>
                </div>
            </section>

            <div className="page-subtitle-container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 5%', marginBottom: '2rem' }}>
                <p style={{ fontSize: '1.1rem', color: '#666' }}>Stay updated with latest news and developments relevant for civil services examination preparation</p>
            </div>

            <section className="ca-content">
                <div className="ca-filters" style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap', maxWidth: '1200px', margin: '0 auto 2rem', padding: '0 5%', justifyContent: 'center' }}>
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            className={`ca-filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat.id)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className="ca-articles" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
                    {filteredArticles.map((article, index) => (
                        <div key={index} className="paper-card" style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', transition: 'all 0.3s ease', border: '1px solid #eee', borderTop: '4px solid #ffb606', minHeight: '280px', display: 'flex', flexDirection: 'column' }}>
                            <div className="paper-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                <span className="paper-badge" style={{ background: '#e8f0f8', color: '#1e3a5f', padding: '0.4rem 1rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase' }}>{article.category}</span>
                                <span className={`ca-badge ${article.importanceClass}`} style={{ padding: '0.3rem 0.7rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>{article.importance}</span>
                            </div>
                            <h3 style={{ fontSize: '1.2rem', color: '#2d4a6d', marginBottom: '0.5rem', fontWeight: 700 }}>{article.title}</h3>
                            <p className="paper-subtitle" style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem', flex: 1 }}>{article.description}</p>
                            <div className="paper-stats" style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid #f0f0f0' }}>
                                <div className="paper-stat" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#777' }}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                        <line x1="16" y1="2" x2="16" y2="6" />
                                        <line x1="8" y1="2" x2="8" y2="6" />
                                        <line x1="3" y1="10" x2="21" y2="10" />
                                    </svg>
                                    <span>{article.date}</span>
                                </div>
                            </div>
                            <div className="paper-actions" style={{ display: 'flex', gap: '1rem' }}>
                                <button className="btn-download" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.8rem', background: '#1e3a5f', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.3s', boxShadow: '0 4px 12px rgba(30, 58, 95, 0.2)' }}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                        <polyline points="7 10 12 15 17 10" />
                                        <line x1="12" y1="15" x2="12" y2="3" />
                                    </svg>
                                    Download
                                </button>
                                <button className="btn-view" style={{ padding: '0.8rem', background: '#f5f5f5', border: 'none', borderRadius: '6px', cursor: 'pointer', transition: 'all 0.3s', color: '#1e3a5f' }}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default CurrentAffairsPage;
