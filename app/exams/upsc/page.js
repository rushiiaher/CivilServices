"use client";
import React, { useState, useEffect } from 'react';

const UPSCPage = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [filters, setFilters] = useState({ exam: 'UPSC', type: 'All Types', difficulty: 'All Levels' });
    const [activeCategory, setActiveCategory] = useState('daily-test');
    const [activeSubject, setActiveSubject] = useState('polity');
    const [showSubjectMenu, setShowSubjectMenu] = useState(false);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [testStarted, setTestStarted] = useState(false);
    const [timeElapsed, setTimeElapsed] = useState(0);
    const [selectedTest, setSelectedTest] = useState(null);
    const [activeTestId, setActiveTestId] = useState(null);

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

    const testCategories = [
        { id: 'daily-test', label: 'Daily Test', icon: '📅' },
        { id: 'subjectwise-test', label: 'Subjectwise Test', icon: '📚', hasSubmenu: true },
        { id: 'full-length-test', label: 'Full Length Test', icon: '📝' },
        { id: 'csat', label: 'CSAT', icon: '🧮' },
    ];

    const subjects = [
        { id: 'polity', label: 'Indian Polity', icon: '⚖️' },
        { id: 'history', label: 'History', icon: '🏛️' },
        { id: 'geography', label: 'Geography', icon: '🌍' },
        { id: 'economy', label: 'Economy', icon: '💰' },
    ];

    const questionsBySubject = {
        'polity': [
            { id: 1, question: 'Which article of the Indian Constitution deals with the Right to Equality?', options: ['Article 14', 'Article 15', 'Article 16', 'Article 17'], answer: 'Article 14' },
            { id: 2, question: 'The Directive Principles of State Policy are contained in which part of the Constitution?', options: ['Part III', 'Part IV', 'Part V', 'Part VI'], answer: 'Part IV' },
        ],
        'history': [
            { id: 11, question: 'The Battle of Plassey was fought in which year?', options: ['1757', '1764', '1857', '1947'], answer: '1757' },
            { id: 12, question: 'Who founded the Indian National Congress?', options: ['A.O. Hume', 'Dadabhai Naoroji', 'Bal Gangadhar Tilak', 'Mahatma Gandhi'], answer: 'A.O. Hume' },
        ],
        'geography': [
            { id: 21, question: 'Which is the longest river in India?', options: ['Ganga', 'Godavari', 'Brahmaputra', 'Yamuna'], answer: 'Ganga' },
            { id: 22, question: 'The Tropic of Cancer passes through how many Indian states?', options: ['6', '7', '8', '9'], answer: '8' },
        ],
        'economy': [
            { id: 31, question: 'What is the base year for calculating GDP in India?', options: ['2004-05', '2011-12', '2014-15', '2017-18'], answer: '2011-12' },
            { id: 32, question: 'Which organization regulates the banking sector in India?', options: ['SEBI', 'RBI', 'NABARD', 'SIDBI'], answer: 'RBI' },
        ]
    };

    const dailyTestQuestions = [
        { id: 1, question: 'Which of the following is NOT a Fundamental Right under the Indian Constitution?', options: ['Right to Equality', 'Right to Property', 'Right to Freedom', 'Right against Exploitation'], answer: 'Right to Property' },
        { id: 2, question: 'The term "Gross Domestic Product" refers to:', options: ['Total value of goods produced in a country', 'Total value of services produced in a country', 'Total value of goods and services produced in a country', 'Total exports of a country'], answer: 'Total value of goods and services produced in a country' },
    ];

    const csatQuestions = [
        { id: 1, question: 'If 5x + 3 = 28, what is the value of x?', options: ['4', '5', '6', '7'], answer: '5' },
        { id: 2, question: 'A train travels 120 km in 2 hours. What is its average speed?', options: ['50 km/h', '60 km/h', '70 km/h', '80 km/h'], answer: '60 km/h' },
    ];

    const fullLengthTests = [
        {
            id: 1,
            title: 'UPSC Prelims Mock Test 2024 - Series 1',
            description: 'Complete prelims pattern test with 100 questions',
            duration: '120 min',
            totalQuestions: 100,
            difficulty: 'Hard',
            questions: [
                { id: 1, question: 'The Constitution of India was adopted on which date?', options: ['26th January 1950', '26th November 1949', '15th August 1947', '26th January 1949'], answer: '26th November 1949' },
            ]
        },
    ];

    const handleFilterChange = (e) => {
        const { id, value } = e.target;
        const filterKey = id.replace('Filter', '');
        setFilters(prev => ({ ...prev, [filterKey]: value }));
    };

    const clearFilters = () => {
        setFilters({ exam: 'UPSC', type: 'All Types', difficulty: 'All Levels' });
    };

    const handleCategoryClick = (categoryId) => {
        setActiveCategory(categoryId);
        if (categoryId === 'subjectwise-test') {
            setShowSubjectMenu(true);
        } else {
            setShowSubjectMenu(false);
        }
        setTestStarted(false);
        setTimeElapsed(0);
        setSelectedAnswers({});
    };

    useEffect(() => {
        let interval;
        if (testStarted) {
            interval = setInterval(() => {
                setTimeElapsed(prev => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [testStarted]);

    const formatTime = (seconds) => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleAnswerChange = (questionId, answer) => {
        if (!testStarted) setTestStarted(true);
        setSelectedAnswers(prev => ({ ...prev, [questionId]: answer }));
    };

    const clearAnswer = (questionId) => {
        setSelectedAnswers(prev => {
            const newAnswers = { ...prev };
            delete newAnswers[questionId];
            return newAnswers;
        });
    };

    const startTest = () => {
        setTestStarted(true);
        setTimeElapsed(0);
        setSelectedAnswers({});
    };

    const resetTest = () => {
        setTestStarted(false);
        setTimeElapsed(0);
        setSelectedAnswers({});
    };

    const startSpecificTest = (test) => {
        setSelectedTest(test);
        setActiveTestId(test.id);
        setTestStarted(true);
        setTimeElapsed(0);
        setSelectedAnswers({});
    };

    const backToTestList = () => {
        setSelectedTest(null);
        setActiveTestId(null);
        setTestStarted(false);
        setTimeElapsed(0);
        setSelectedAnswers({});
    };

    const getCurrentQuestions = () => {
        if (activeCategory === 'full-length-test' && selectedTest) {
            return selectedTest.questions;
        }
        switch (activeCategory) {
            case 'subjectwise-test':
                return questionsBySubject[activeSubject];
            case 'daily-test':
                return dailyTestQuestions;
            case 'csat':
                return csatQuestions;
            default:
                return [];
        }
    };

    const currentQuestions = getCurrentQuestions();

    const getCategoryTitle = () => {
        if (activeCategory === 'subjectwise-test') {
            return `${subjects.find(s => s.id === activeSubject)?.label} - Practice Questions`;
        }
        if (activeCategory === 'full-length-test' && selectedTest) {
            return selectedTest.title;
        }
        return testCategories.find(c => c.id === activeCategory)?.label || '';
    };

    const shouldShowQuestions = ['subjectwise-test', 'daily-test', 'csat'].includes(activeCategory) || (activeCategory === 'full-length-test' && selectedTest);
    const shouldShowTestCards = activeCategory === 'full-length-test' && !selectedTest;

    return (
        <main>
            <section className="page-title-section">
                <div className="page-title-container">
                    <h1 className="page-title">UPSC Civil Services Examination</h1>
                </div>
            </section>

            <div className="page-subtitle-container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 5%', marginBottom: '2rem' }}>
                <p style={{ fontSize: '1.1rem', color: '#666' }}>Complete guide and resources for India's most prestigious examination - IAS, IPS, IFS and 24 other services</p>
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
                        <h2>UPSC CSE Overview</h2>
                        <div className="content-grid">
                            <div className="info-card">
                                <h3>About the Exam</h3>
                                <p>The Union Public Service Commission (UPSC) conducts the Civil Services Examination (CSE) to recruit candidates for various civil services positions including IAS, IPS, IFS, and 21 other services.</p>
                                <ul>
                                    <li>Conducted by: Union Public Service Commission</li>
                                    <li>Frequency: Once a year</li>
                                    <li>Age Limit: 21-32 years (relaxation for reserved categories)</li>
                                    <li>Educational Qualification: Bachelor's degree from recognized university</li>
                                    <li>Number of Attempts: 6 for General, 9 for OBC, Unlimited for SC/ST</li>
                                </ul>
                            </div>
                            <div className="info-card">
                                <h3>Exam Stages</h3>
                                <ul>
                                    <li><strong>Prelims:</strong> Objective type screening test (2 papers)</li>
                                    <li><strong>Mains:</strong> Written examination (9 papers)</li>
                                    <li><strong>Interview:</strong> Personality test (275 marks)</li>
                                </ul>
                            </div>
                            <div className="info-card">
                                <h3>Important Dates 2024</h3>
                                <ul>
                                    <li>Notification: February 2024</li>
                                    <li>Application Deadline: March 2024</li>
                                    <li>Prelims Exam: May 2024</li>
                                    <li>Mains Exam: September 2024</li>
                                    <li>Interview: February-April 2025</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'pattern' && (
                    <div className="tab-content active" id="pattern">
                        <h2>UPSC Exam Pattern</h2>
                        
                        <div className="pattern-section">
                            <h3>Preliminary Examination (Objective Type)</h3>
                            <table className="exam-table">
                                <thead>
                                    <tr>
                                        <th>Paper</th>
                                        <th>Subject</th>
                                        <th>Marks</th>
                                        <th>Duration</th>
                                        <th>Negative Marking</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Paper I</td>
                                        <td>General Studies</td>
                                        <td>200</td>
                                        <td>2 hours</td>
                                        <td>1/3 for each wrong answer</td>
                                    </tr>
                                    <tr>
                                        <td>Paper II</td>
                                        <td>CSAT (Qualifying - 33% required)</td>
                                        <td>200</td>
                                        <td>2 hours</td>
                                        <td>1/3 for each wrong answer</td>
                                    </tr>
                                </tbody>
                            </table>
                            <p style={{ marginTop: '1rem', color: '#666' }}><strong>Note:</strong> Paper II (CSAT) is qualifying in nature with minimum 33% marks required. Only Paper I marks are counted for merit ranking.</p>
                        </div>

                        <div className="pattern-section">
                            <h3>Main Examination (Written)</h3>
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
                                        <td>Paper A</td>
                                        <td>Indian Language (Qualifying)</td>
                                        <td>300</td>
                                        <td>3 hours</td>
                                    </tr>
                                    <tr>
                                        <td>Paper B</td>
                                        <td>English (Qualifying)</td>
                                        <td>300</td>
                                        <td>3 hours</td>
                                    </tr>
                                    <tr>
                                        <td>Paper I</td>
                                        <td>Essay</td>
                                        <td>250</td>
                                        <td>3 hours</td>
                                    </tr>
                                    <tr>
                                        <td>Paper II</td>
                                        <td>General Studies I (Indian Heritage & Culture, History & Geography)</td>
                                        <td>250</td>
                                        <td>3 hours</td>
                                    </tr>
                                    <tr>
                                        <td>Paper III</td>
                                        <td>General Studies II (Governance, Constitution, Polity, Social Justice & International Relations)</td>
                                        <td>250</td>
                                        <td>3 hours</td>
                                    </tr>
                                    <tr>
                                        <td>Paper IV</td>
                                        <td>General Studies III (Technology, Economic Development, Bio-diversity, Environment, Security & Disaster Management)</td>
                                        <td>250</td>
                                        <td>3 hours</td>
                                    </tr>
                                    <tr>
                                        <td>Paper V</td>
                                        <td>General Studies IV (Ethics, Integrity & Aptitude)</td>
                                        <td>250</td>
                                        <td>3 hours</td>
                                    </tr>
                                    <tr>
                                        <td>Paper VI</td>
                                        <td>Optional Subject - Paper 1</td>
                                        <td>250</td>
                                        <td>3 hours</td>
                                    </tr>
                                    <tr>
                                        <td>Paper VII</td>
                                        <td>Optional Subject - Paper 2</td>
                                        <td>250</td>
                                        <td>3 hours</td>
                                    </tr>
                                </tbody>
                            </table>
                            <p style={{ marginTop: '1rem', color: '#666' }}><strong>Total Marks:</strong> 1750 (Only Papers I to VII are counted for merit. Papers A & B are qualifying with minimum 25% marks required in each)</p>
                        </div>

                        <div className="pattern-section">
                            <h3>Personality Test (Interview)</h3>
                            <table className="exam-table">
                                <thead>
                                    <tr>
                                        <th>Stage</th>
                                        <th>Marks</th>
                                        <th>Duration</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Interview/Personality Test</td>
                                        <td>275</td>
                                        <td>30-45 minutes</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="pattern-section">
                            <h3>Final Merit Calculation</h3>
                            <div className="info-card">
                                <ul>
                                    <li><strong>Mains Written Exam:</strong> 1750 marks</li>
                                    <li><strong>Interview/Personality Test:</strong> 275 marks</li>
                                    <li><strong>Total:</strong> 2025 marks</li>
                                    <li style={{ marginTop: '1rem', color: '#1e3a5f' }}><strong>Note:</strong> Final merit list is prepared based on total marks obtained in Mains (1750) + Interview (275) = 2025 marks</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                )}

                {/* Other tab contents... for brevity I'll add them as I go or use a data-driven approach */}
                {activeTab === 'syllabus' && (
                    <div className="tab-content active" id="syllabus">
                        <div className="syllabus-container prelims-container">
                            <div className="syllabus-main">
                                <h1 className="syllabus-title">UPSC Preliminary Syllabus 2025</h1>
                                <p className="syllabus-intro">The Civil Services Preliminary exam comprises two compulsory papers of 200 marks each (General Studies Paper I and General Studies Paper II).</p>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'mock' && (
                    <div className="tab-content active" id="mock">
                        <section className="pyq-filter-section">
                            <div className="pyq-filter-container">
                                <div className="filter-header">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                                    </svg>
                                    <h3>Filter Tests</h3>
                                </div>
                                <div className="filter-controls">
                                    <div className="filter-group">
                                        <label>Select Exam</label>
                                        <select id="examFilter" value={filters.exam} onChange={handleFilterChange}>
                                            <option>UPSC</option>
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
                                    <div className="filter-group">
                                        <label>Select Difficulty</label>
                                        <select id="difficultyFilter" value={filters.difficulty} onChange={handleFilterChange}>
                                            <option>All Levels</option>
                                            <option>Easy</option>
                                            <option>Medium</option>
                                            <option>Hard</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="filter-footer">
                                    <span>Showing {currentQuestions.length} questions</span>
                                    <button className="clear-filters" onClick={clearFilters}>Clear Filters</button>
                                </div>
                            </div>
                        </section>

                        <section className="mock-test-categories-section">
                            <div className="mock-test-layout">
                                <div className="test-categories-sidebar">
                                    <h3 className="sidebar-title">Test Categories</h3>
                                    {testCategories.map(category => (
                                        <div key={category.id}>
                                            <button
                                                className={`category-item ${activeCategory === category.id ? 'active' : ''}`}
                                                onClick={() => handleCategoryClick(category.id)}
                                            >
                                                <span className="category-icon">{category.icon}</span>
                                                <span className="category-label">{category.label}</span>
                                                <svg className="category-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <polyline points="9 18 15 12 9 6" />
                                                </svg>
                                            </button>
                                            {category.hasSubmenu && showSubjectMenu && activeCategory === 'subjectwise-test' && (
                                                <div className="subject-submenu">
                                                    {subjects.map(subject => (
                                                        <button
                                                            key={subject.id}
                                                            className={`subject-item ${activeSubject === subject.id ? 'active' : ''}`}
                                                            onClick={() => setActiveSubject(subject.id)}
                                                        >
                                                            <span className="subject-icon">{subject.icon}</span>
                                                            <span>{subject.label}</span>
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                <div className="test-questions-content">
                                    {shouldShowQuestions ? (
                                        <>
                                            <div className="test-header-bar">
                                                <h2 className="content-title">{getCategoryTitle()}</h2>
                                                <div className="timer-display">
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <circle cx="12" cy="12" r="10" />
                                                        <polyline points="12 6 12 12 16 14" />
                                                    </svg>
                                                    <span className="timer-text">{formatTime(timeElapsed)}</span>
                                                    {!testStarted && (
                                                        <button className="btn-start-timer" onClick={startTest}>Start Test</button>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="questions-list">
                                                {currentQuestions.map((q, index) => (
                                                    <div key={q.id} className="question-item">
                                                        <div className="question-number">Q{index + 1}</div>
                                                        <div className="question-content">
                                                            <h4 className="question-text">{q.question}</h4>
                                                            <div className="options-list">
                                                                {q.options.map((option, optIndex) => (
                                                                    <label key={optIndex} className="option-item">
                                                                        <input
                                                                            type="radio"
                                                                            name={`question-${q.id}`}
                                                                            value={option}
                                                                            checked={selectedAnswers[q.id] === option}
                                                                            onChange={() => handleAnswerChange(q.id, option)}
                                                                        />
                                                                        <span className="option-label">{String.fromCharCode(65 + optIndex)}. {option}</span>
                                                                    </label>
                                                                ))}
                                                            </div>
                                                            <div className="question-actions">
                                                                <button
                                                                    className="btn-clear-answer"
                                                                    onClick={() => clearAnswer(q.id)}
                                                                    disabled={!selectedAnswers[q.id]}
                                                                >
                                                                    Clear
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="test-actions">
                                                <button className="btn-submit-test">Submit Test</button>
                                                <button className="btn-reset-test" onClick={resetTest}>Reset Test</button>
                                                {activeCategory === 'full-length-test' && selectedTest && (
                                                    <button className="btn-back-to-list" onClick={backToTestList}>Back to Tests</button>
                                                )}
                                            </div>
                                        </>
                                    ) : shouldShowTestCards ? (
                                        <>
                                            <h2 className="content-title">{getCategoryTitle()}</h2>
                                            <div className="test-cards-grid">
                                                {fullLengthTests.map(test => (
                                                    <div key={test.id} className="horizontal-test-card">
                                                        <div className="test-card-content">
                                                            <div className="test-card-header-info">
                                                                <h3>{test.title}</h3>
                                                                <span className={`difficulty-badge ${test.difficulty.toLowerCase()}`}>{test.difficulty}</span>
                                                            </div>
                                                            <p className="test-description">{test.description}</p>
                                                            <div className="test-meta-info">
                                                                <div className="meta-item">
                                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                                        <circle cx="12" cy="12" r="10" />
                                                                        <polyline points="12 6 12 12 16 14" />
                                                                    </svg>
                                                                    <span>{test.duration}</span>
                                                                </div>
                                                                <div className="meta-item">
                                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                                        <path d="M9 11l3 3L22 4" />
                                                                        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                                                                    </svg>
                                                                    <span>{test.totalQuestions} Questions</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="test-card-action">
                                                            <button className="btn-start-test-card" onClick={() => startSpecificTest(test)}>
                                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                                    <polygon points="5 3 19 12 5 21 5 3" />
                                                                </svg>
                                                                Start Test
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </>
                                    ) : (
                                        <div className="placeholder-message">
                                            <h2>Select a category to view tests</h2>
                                            <p>Choose from Daily Test, Subjectwise Test, Full Length Test, or CSAT</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </section>
                    </div>
                )}

                {activeTab === 'current' && (
                    <div className="tab-content active" id="current">
                        <section className="ca-content">
                            <div className="ca-articles" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
                                {[
                                    { category: 'Economy', icon: '📊', importance: 'High Importance', importanceClass: 'high', title: 'Economic Survey 2024 - Key Highlights', description: 'Major economic indicators and growth projections for India in 2024', date: 'Jan 22, 2024' },
                                    { category: 'International Relations', icon: '🌍', importance: 'High Importance', importanceClass: 'high', title: 'India-China Border Updates', description: 'Latest developments in India-China relations and border management', date: 'Jan 20, 2024' },
                                    { category: 'Politics', icon: '🏛️', importance: 'Medium Importance', importanceClass: 'medium', title: 'Supreme Court Verdict on Electoral Bonds', description: 'Analysis of the landmark judgment and its implications', date: 'Jan 18, 2024' },
                                ].map((article, index) => (
                                    <div key={index} className="paper-card" style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', border: '1px solid #eee', borderTop: '4px solid #ffb606' }}>
                                        <div className="paper-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                            <span className="paper-badge" style={{ background: '#e8f0f8', color: '#1e3a5f', padding: '0.4rem 1rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700 }}>{article.category}</span>
                                            <span className={`ca-badge ${article.importanceClass}`} style={{ padding: '0.3rem 0.7rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>{article.importance}</span>
                                        </div>
                                        <h3 style={{ fontSize: '1.2rem', color: '#2d4a6d', marginBottom: '0.5rem', fontWeight: 700 }}>{article.title}</h3>
                                        <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem' }}>{article.description}</p>
                                        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid #f0f0f0' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#777' }}>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                                    <line x1="16" y1="2" x2="16" y2="6" />
                                                    <line x1="8" y1="2" x2="8" y2="6" />
                                                    <line x1="3" y1="10" x2="21" y2="10" />
                                                </svg>
                                                <span>{article.date}</span>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <button className="btn-download" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.8rem', background: '#1e3a5f', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 600, cursor: 'pointer' }}>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                                    <polyline points="7 10 12 15 17 10" />
                                                    <line x1="12" y1="15" x2="12" y2="3" />
                                                </svg>
                                                Download
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                )}

                {activeTab === 'strategy' && (
                    <div className="tab-content active" id="strategy">
                        <h2>UPSC Preparation Strategy</h2>
                        <div className="strategy-section">
                            <h3>Prelims Strategy</h3>
                            <ul>
                                <li>Start with NCERT books (Class 6-12) for building strong fundamentals</li>
                                <li>Read newspapers daily (The Hindu/Indian Express) for current affairs</li>
                                <li>Practice previous year questions extensively</li>
                                <li>Take at least 20-25 full-length mock tests before the exam</li>
                                <li>Focus on accuracy over speed in the initial months</li>
                            </ul>
                        </div>
                        <div className="strategy-section">
                            <h3>Mains Strategy</h3>
                            <ul>
                                <li>Practice answer writing daily (minimum 2-3 answers)</li>
                                <li>Develop a structured approach to answer presentation</li>
                                <li>Use diagrams, flowcharts, and tables wherever possible</li>
                                <li>Stay updated with government schemes and policies</li>
                                <li>Revise your notes multiple times before the exam</li>
                            </ul>
                        </div>
                        <div className="strategy-section">
                            <h3>Interview Strategy</h3>
                            <ul>
                                <li>Be thorough with your DAF (Detailed Application Form)</li>
                                <li>Stay updated with current national and international issues</li>
                                <li>Practice mock interviews with peers and mentors</li>
                                <li>Maintain composure and be honest in your responses</li>
                                <li>Develop opinions on contemporary issues</li>
                            </ul>
                        </div>
                    </div>
                )}

                {activeTab === 'notifications' && (
                    <div className="tab-content active" id="notifications">
                        <h2>UPSC Notifications & Updates</h2>
                        <div className="notification-list">
                            <div className="notification-item">
                                <span className="notif-date">February 10, 2024</span>
                                <h4>UPSC CSE 2024 Notification Released</h4>
                                <p>The Union Public Service Commission has released the official notification for Civil Services Examination 2024. Online applications are now open.</p>
                            </div>
                            <div className="notification-item">
                                <span className="notif-date">January 28, 2024</span>
                                <h4>UPSC Calendar 2024 Published</h4>
                                <p>UPSC has published the examination calendar for 2024. Check important dates for all major examinations.</p>
                            </div>
                            <div className="notification-item">
                                <span className="notif-date">January 15, 2024</span>
                                <h4>CSE 2023 Final Results Declared</h4>
                                <p>The final results of Civil Services Examination 2023 have been declared. A total of 1016 candidates have been recommended for appointment.</p>
                            </div>
                            <div className="notification-item">
                                <span className="notif-date">December 20, 2023</span>
                                <h4>Interview Schedule for CSE 2023</h4>
                                <p>UPSC has released the interview schedule for qualified candidates of CSE 2023 Mains examination.</p>
                            </div>
                        </div>
                    </div>
                )}
            </section>
        </main>
    );
};

export default UPSCPage;
