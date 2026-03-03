"use client";
import React, { useState, useEffect } from 'react';
import PaperCard from '../../components/PaperCard';

const PYQPage = () => {
    const [filters, setFilters] = useState({
        exam: 'All Exams',
        year: 'All Years',
        type: 'All Types'
    });
    const [pyqData, setPyqData] = useState([]);

    useEffect(() => {
        fetch('/api/admin/pyq').then(r => r.json()).then(setPyqData).catch(() => setPyqData([]));
    }, []);

    const filteredPapers = pyqData.filter(paper => {
        return (filters.exam === 'All Exams' || paper.exam === filters.exam) &&
            (filters.year === 'All Years' || paper.year === filters.year) &&
            (filters.type === 'All Types' || paper.type === filters.type);
    });

    const handleFilterChange = (e) => {
        const { id, value } = e.target;
        const filterKey = id.replace('Filter', '');
        setFilters(prev => ({ ...prev, [filterKey]: value }));
    };

    const clearFilters = () => {
        setFilters({ exam: 'All Exams', year: 'All Years', type: 'All Types' });
    };

    return (
        <main>
            <section className="page-title-section" style={{ background: "url('/images/pyq.png') center center/cover no-repeat" }}>
                <div className="page-title-container">
                    <h1 className="page-title">Previous Year Questions</h1>
                </div>
            </section>

            <section className="pyq-filter-section">
                <div className="pyq-filter-container">
                    <div className="filter-header">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                        </svg>
                        <h3>Filter Papers</h3>
                    </div>
                    <div className="filter-controls">
                        <div className="filter-group">
                            <label>Select Exam</label>
                            <select id="examFilter" value={filters.exam} onChange={handleFilterChange}>
                                <option>All Exams</option>
                                <option>UPSC</option>
                                <option>MPSC</option>
                                <option>BPSC</option>
                            </select>
                        </div>
                        <div className="filter-group">
                            <label>Select Year</label>
                            <select id="yearFilter" value={filters.year} onChange={handleFilterChange}>
                                <option>All Years</option>
                                <option>2024</option>
                                <option>2023</option>
                                <option>2022</option>
                                <option>2021</option>
                                <option>2020</option>
                            </select>
                        </div>
                        <div className="filter-group">
                            <label>Select Type</label>
                            <select id="typeFilter" value={filters.type} onChange={handleFilterChange}>
                                <option>All Types</option>
                                <option>Prelims</option>
                                <option>Mains</option>
                            </select>
                        </div>
                    </div>
                    <div className="filter-footer">
                        <span>Showing {filteredPapers.length} of {pyqData.length} papers</span>
                        <button className="clear-filters" onClick={clearFilters}>Clear Filters</button>
                    </div>
                </div>
            </section>

            <section className="pyq-papers">
                <div className="papers-grid">
                    {filteredPapers.map((paper, index) => (
                        <PaperCard key={index} {...paper} />
                    ))}
                </div>
            </section>
        </main>
    );
};

export default PYQPage;
