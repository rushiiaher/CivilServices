import React from 'react';

const PaperCard = ({ exam, year, type, title, subtitle, solutionsAvailable }) => {
    return (
        <div className="paper-card">
            <div className="paper-header">
                <span className="paper-badge">{exam}</span>
                <span className="paper-year">{year}</span>
            </div>
            <h3>{title}</h3>
            <p className="paper-subtitle">{subtitle}</p>
            <div className="paper-stats">
                <div className="paper-stat solutions">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                    </svg>
                    <span>{solutionsAvailable ? 'Solutions Available' : 'PDF Available'}</span>
                </div>
            </div>
            <div className="paper-actions">
                <button className="btn-download">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Download PDF
                </button>
                <button className="btn-view">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default PaperCard;
