"use client";
import React, { useState } from 'react';
import PaperCard from '../../../components/PaperCard';

const MPSCPage = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [activeCACategory, setActiveCACategory] = useState('all');

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'pattern', label: 'Exam Pattern' },
        { id: 'syllabus', label: 'Syllabus' },
        { id: 'study', label: 'Study Material' },
        { id: 'current', label: 'Current Affairs' },
        { id: 'pyq', label: 'PYQs' },
        { id: 'mock', label: 'Mock Tests' },
        { id: 'strategy', label: 'Strategy' },
        { id: 'notifications', label: 'Notifications' },
    ];

    const caArticles = [
        { category: 'Maharashtra Economy', icon: '📊', importance: 'High Importance', importanceClass: 'high', title: 'Maharashtra Economic Survey 2024 - Key Highlights', description: 'Major economic indicators and growth projections for Maharashtra with implications for MPSC exam preparation', date: 'Jan 22, 2025', catId: 'economy' },
        { category: 'Government Schemes', icon: '🏛️', importance: 'High Importance', importanceClass: 'high', title: 'Maharashtra Government Schemes 2024', description: 'Latest government schemes and policies launched by Maharashtra government for various sectors', date: 'Jan 20, 2025', catId: 'schemes' },
        { category: 'Politics', icon: '🏛️', importance: 'Medium Importance', importanceClass: 'medium', title: 'Maharashtra Legislative Assembly Updates', description: 'Recent developments and important bills passed in Maharashtra Legislative Assembly', date: 'Jan 18, 2025', catId: 'politics' },
        { category: 'Environment', icon: '🌱', importance: 'High Importance', importanceClass: 'high', title: 'Maharashtra Climate Action Plan 2024', description: 'State\'s initiatives for climate change mitigation and environmental conservation', date: 'Jan 15, 2025', catId: 'environment' },
        { category: 'Agriculture', icon: '🌾', importance: 'Medium Importance', importanceClass: 'medium', title: 'Maharashtra Agricultural Policies and Reforms', description: 'New agricultural policies, MSP updates, and farmer welfare schemes in Maharashtra', date: 'Jan 12, 2025', catId: 'agriculture' },
    ];

    const filteredCA = activeCACategory === 'all' ? caArticles : caArticles.filter(a => a.catId === activeCACategory);

    return (
        <main>
            <section className="page-title-section">
                <div className="page-title-container">
                    <h1 className="page-title">MPSC State Services Examination</h1>
                </div>
            </section>

            <div className="page-subtitle-container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 5%', marginBottom: '2rem' }}>
                <p style={{ fontSize: '1.1rem', color: '#666' }}>Complete guide for Maharashtra Public Service Commission - State Services, Police Services, and other Group A & B services</p>
            </div>

            <section className="exam-tabs-section">
                <div className="exam-tabs">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            className={`exam-tab ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </section>

            <section className="exam-content">
                {activeTab === 'overview' && (
                    <div className="tab-content active" id="overview">
                        <h2>MPSC State Services Overview</h2>
                        <div className="content-grid">
                            <div className="info-card">
                                <h3>About the Exam</h3>
                                <p>Maharashtra Public Service Commission (MPSC) conducts State Services Examination for recruitment to various Group A and Group B services in Maharashtra state administration.</p>
                                <ul>
                                    <li>Conducted by: Maharashtra Public Service Commission</li>
                                    <li>Frequency: Once a year</li>
                                    <li>Age Limit: 19-38 years (relaxation for reserved categories)</li>
                                    <li>Educational Qualification: Bachelor's degree from recognized university</li>
                                    <li>Medium: Marathi, Hindi, or English</li>
                                </ul>
                            </div>
                            <div className="info-card">
                                <h3>Exam Stages</h3>
                                <ul>
                                    <li><strong>Prelims:</strong> Objective type screening test (2 papers)</li>
                                    <li><strong>Mains:</strong> Written examination (6 papers)</li>
                                    <li><strong>Interview:</strong> Personality test (100 marks)</li>
                                </ul>
                            </div>
                            <div className="info-card">
                                <h3>Important Dates 2024</h3>
                                <ul>
                                    <li>Notification: March 2024</li>
                                    <li>Application Deadline: April 2024</li>
                                    <li>Prelims Exam: June 2024</li>
                                    <li>Mains Exam: October 2024</li>
                                    <li>Interview: January-March 2025</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'pattern' && (
                    <div className="tab-content active" id="pattern">
                        <h2>MPSC Exam Pattern</h2>
                        <div className="pattern-section">
                            <h3>Preliminary Examination</h3>
                            <table className="exam-table">
                                <thead>
                                    <tr>
                                        <th>Paper</th>
                                        <th>Subject</th>
                                        <th>Marks</th>
                                        <th>Duration</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Paper I</td>
                                        <td>General Studies</td>
                                        <td>200</td>
                                        <td>2 hours</td>
                                    </tr>
                                    <tr>
                                        <td>Paper II</td>
                                        <td>CSAT (Qualifying)</td>
                                        <td>200</td>
                                        <td>2 hours</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        {/* mains pattern table... */}
                    </div>
                )}

                {activeTab === 'current' && (
                    <div className="tab-content active" id="current">
                        <h2>MPSC Current Affairs</h2>
                        <div className="ca-filters">
                            <button className={`ca-filter-btn ${activeCACategory === 'all' ? 'active' : ''}`} onClick={() => setActiveCACategory('all')}>All</button>
                            <button className={`ca-filter-btn ${activeCACategory === 'economy' ? 'active' : ''}`} onClick={() => setActiveCACategory('economy')}>Economy</button>
                            <button className={`ca-filter-btn ${activeCACategory === 'politics' ? 'active' : ''}`} onClick={() => setActiveCACategory('politics')}>Politics</button>
                            <button className={`ca-filter-btn ${activeCACategory === 'schemes' ? 'active' : ''}`} onClick={() => setActiveCACategory('schemes')}>Schemes</button>
                        </div>
                        <div className="ca-articles">
                            {filteredCA.map((article, index) => (
                                <div key={index} className="ca-article">
                                    <div className="ca-article-icon">{article.icon}</div>
                                    <div className="ca-article-content">
                                        <div className="ca-article-meta">
                                            <span className="ca-category">{article.category}</span>
                                            <span className={`ca-badge ${article.importanceClass}`}>{article.importance}</span>
                                        </div>
                                        <h3>{article.title}</h3>
                                        <p>{article.description}</p>
                                        <div className="ca-article-footer">
                                            <span className="ca-date">{article.date}</span>
                                            <div className="ca-action-buttons">
                                                <button className="ca-download-btn">Download</button>
                                                <button className="ca-view-btn">View</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* logic for other tabs... */}
                {activeTab === 'pyq' && (
                    <div className="tab-content active" id="pyq">
                        <h2>Previous Year Questions</h2>
                        <div className="papers-grid">
                            <PaperCard exam="MPSC" year="2023" title="MPSC Prelims 2023" subtitle="General Studies Paper I" solutionsAvailable={true} />
                            <PaperCard exam="MPSC" year="2022" title="MPSC Mains 2022" subtitle="General Studies Paper I" solutionsAvailable={true} />
                        </div>
                    </div>
                )}
            </section>
        </main>
    );
};

export default MPSCPage;
