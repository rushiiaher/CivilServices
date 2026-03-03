"use client";
import React, { useState } from 'react';
import Link from 'next/link';

const BPSCPage = () => {
    const [activeTab, setActiveTab] = useState('overview');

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

    return (
        <main>
            <section className="page-title-section">
                <div className="page-title-container">
                    <h1 className="page-title">BPSC Combined Competitive Examination</h1>
                </div>
            </section>

            <div className="page-subtitle-container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 5%', marginBottom: '2rem' }}>
                <p style={{ fontSize: '1.1rem', color: '#666' }}>Complete guide for Bihar Public Service Commission - Administrative Services, Police Services, and other Group A & B services</p>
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
                        <h2>BPSC CCE Overview</h2>
                        <div className="content-grid">
                            <div className="info-card">
                                <h3>About the Exam</h3>
                                <p>Bihar Public Service Commission (BPSC) conducts Combined Competitive Examination (CCE) for recruitment to various Group A and Group B services in Bihar state administration.</p>
                                <ul>
                                    <li>Conducted by: Bihar Public Service Commission</li>
                                    <li>Frequency: Once a year</li>
                                    <li>Age Limit: 20-37 years (relaxation for reserved categories)</li>
                                    <li>Educational Qualification: Bachelor's degree from recognized university</li>
                                    <li>Medium: Hindi or English</li>
                                </ul>
                            </div>
                            <div className="info-card">
                                <h3>Exam Stages</h3>
                                <ul>
                                    <li><strong>Prelims:</strong> Objective type screening test (1 paper)</li>
                                    <li><strong>Mains:</strong> Written examination (4 papers)</li>
                                    <li><strong>Interview:</strong> Personality test (120 marks)</li>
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
                        <h2>BPSC Exam Pattern</h2>
                        <div className="pattern-section">
                            <h3>Preliminary Examination</h3>
                            <table className="exam-table">
                                <thead>
                                    <tr>
                                        <th>Paper</th>
                                        <th>Subject</th>
                                        <th>Questions</th>
                                        <th>Marks</th>
                                        <th>Duration</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Paper I</td>
                                        <td>General Studies</td>
                                        <td>150</td>
                                        <td>150</td>
                                        <td>2 hours</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'study' && (
                    <div className="tab-content active" id="study">
                        <h2>Study Material</h2>
                        <p>Access comprehensive study materials for BPSC preparation in Hindi and English</p>
                        <Link href="/study-materials" className="btn-link">View All Study Materials →</Link>
                    </div>
                )}

                {activeTab === 'current' && (
                    <div className="tab-content active" id="current">
                        <h2>Current Affairs</h2>
                        <p>Stay updated with latest current affairs relevant for BPSC</p>
                        <Link href="/current-affairs" className="btn-link">View Current Affairs →</Link>
                    </div>
                )}

                {activeTab === 'pyq' && (
                    <div className="tab-content active" id="pyq">
                        <h2>Previous Year Questions</h2>
                        <p>Practice with previous year question papers</p>
                        <Link href="/pyq" className="btn-link">View PYQs →</Link>
                    </div>
                )}

                {activeTab === 'mock' && (
                    <div className="tab-content active" id="mock">
                        <h2>Mock Tests</h2>
                        <p>Take mock tests to evaluate your preparation</p>
                        <Link href="/mock-test" className="btn-link">View Mock Tests →</Link>
                    </div>
                )}
            </section>
        </main>
    );
};

export default BPSCPage;
