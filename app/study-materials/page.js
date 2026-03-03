"use client";
import React, { useState } from 'react';
import PaperCard from '../../components/PaperCard';

const StudyMaterialsPage = () => {
    const [filters, setFilters] = useState({
        exam: 'All Exams',
        subject: 'All Subjects',
        format: 'All Formats'
    });

    const materialData = [
        { exam: 'UPSC', subject: 'History', title: 'Ancient India History Notes', subtitle: 'Complete notes for UPSC Prelims & Mains', solutionsAvailable: false, format: 'PDF', year: 'New' },
        { exam: 'UPSC', subject: 'Geography', title: 'Indian Geography Notes', subtitle: 'Comprehensive coverage for UPSC', solutionsAvailable: false, format: 'PDF', year: 'Updated' },
        { exam: 'MPSC', subject: 'History', title: 'Maharashtra History Notes', subtitle: 'Complete notes for MPSC Prelims & Mains', solutionsAvailable: false, format: 'PDF', year: 'New' },
        { exam: 'MPSC', subject: 'Geography', title: 'Maharashtra Geography Notes', subtitle: 'Comprehensive coverage for MPSC', solutionsAvailable: false, format: 'PDF', year: 'Updated' },
    ];

    const filteredMaterials = materialData.filter(material => {
        return (filters.exam === 'All Exams' || material.exam === filters.exam) &&
            (filters.subject === 'All Subjects' || material.subject === filters.subject) &&
            (filters.format === 'All Formats' || material.format === filters.format);
    });

    const handleFilterChange = (e) => {
        const { id, value } = e.target;
        const filterKey = id.replace('Filter', '');
        setFilters(prev => ({ ...prev, [filterKey]: value }));
    };

    const clearFilters = () => {
        setFilters({ exam: 'All Exams', subject: 'All Subjects', format: 'All Formats' });
    };

    return (
        <main>
            <section className="page-title-section" style={{ background: "url('/images/studymaterial.webp') center center/cover no-repeat" }}>
                <div className="page-title-container">
                    <h1 className="page-title">Study Material</h1>
                </div>
            </section>

            <section className="pyq-filter-section">
                <div className="pyq-filter-container">
                    <div className="filter-header">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                        </svg>
                        <h3>Filter Materials</h3>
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
                            <label>Select Subject</label>
                            <select id="subjectFilter" value={filters.subject} onChange={handleFilterChange}>
                                <option>All Subjects</option>
                                <option>History</option>
                                <option>Geography</option>
                                <option>Polity</option>
                                <option>Economy</option>
                            </select>
                        </div>
                        <div className="filter-group">
                            <label>Select Format</label>
                            <select id="formatFilter" value={filters.format} onChange={handleFilterChange}>
                                <option>All Formats</option>
                                <option>PDF</option>
                                <option>Video</option>
                            </select>
                        </div>
                    </div>
                    <div className="filter-footer">
                        <span>Showing {filteredMaterials.length} of {materialData.length} materials</span>
                        <button className="clear-filters" onClick={clearFilters}>Clear Filters</button>
                    </div>
                </div>
            </section>

            <section className="pyq-papers">
                <div className="papers-grid">
                    {filteredMaterials.map((material, index) => (
                        <PaperCard
                            key={index}
                            exam={material.subject}
                            year={material.year}
                            title={material.title}
                            subtitle={material.subtitle}
                            solutionsAvailable={material.solutionsAvailable}
                        />
                    ))}
                </div>
            </section>
        </main>
    );
};

export default StudyMaterialsPage;
