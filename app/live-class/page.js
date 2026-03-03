import React from 'react';
import Link from 'next/link';

const LiveClassPage = () => {
    return (
        <main>
            <section className="coming-soon-section">
                <div className="coming-soon-container">
                    <div className="coming-soon-icon">
                        <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#1e3a5f" strokeWidth="1.5">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                    </div>
                    <h1>Live Classes Coming Soon!</h1>
                    <p>We are working hard to bring you interactive live classes with expert faculty. Stay tuned for updates on our upcoming live sessions for UPSC, MPSC, and BPSC preparation.</p>
                    <div className="coming-soon-features">
                        <div className="feature-item">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1e3a5f" strokeWidth="2">
                                <polyline points="9 11 12 14 22 4"></polyline>
                                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                            </svg>
                            <span>Interactive Live Sessions</span>
                        </div>
                        <div className="feature-item">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1e3a5f" strokeWidth="2">
                                <polyline points="9 11 12 14 22 4"></polyline>
                                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                            </svg>
                            <span>Expert Faculty Guidance</span>
                        </div>
                        <div className="feature-item">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1e3a5f" strokeWidth="2">
                                <polyline points="9 11 12 14 22 4"></polyline>
                                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                            </svg>
                            <span>Doubt Clearing Sessions</span>
                        </div>
                        <div className="feature-item">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1e3a5f" strokeWidth="2">
                                <polyline points="9 11 12 14 22 4"></polyline>
                                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                            </svg>
                            <span>Recorded Class Access</span>
                        </div>
                    </div>
                    <Link href="/" className="btn-back-home">Back to Home</Link>
                </div>
            </section>
        </main>
    );
};

export default LiveClassPage;
