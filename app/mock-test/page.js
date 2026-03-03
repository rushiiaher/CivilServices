"use client";
import React, { useState, useEffect } from 'react';
import DailyTestCalendar from '../../components/DailyTestCalendar';

const MockTestPage = () => {
    const [filters, setFilters] = useState({
        exam: 'All Exams',
        type: 'All Types',
        difficulty: 'All Levels'
    });

    const [activeCategory, setActiveCategory] = useState('daily-test');
    const [activeSubject, setActiveSubject] = useState('polity');
    const [showSubjectMenu, setShowSubjectMenu] = useState(false);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [testStarted, setTestStarted] = useState(false);
    const [timeElapsed, setTimeElapsed] = useState(0);
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedTest, setSelectedTest] = useState(null);
    const [activeTestId, setActiveTestId] = useState(null);

    const testCategories = [
        { id: 'daily-test', label: 'Daily Test', icon: '📅' },
        { id: 'subjectwise-test', label: 'Subjectwise Test', icon: '📚', hasSubmenu: true },
        { id: 'full-length-test', label: 'Full Length Test', icon: '📝' },
        { id: 'csat', label: 'CSAT', icon: '🧮' },
        { id: 'current-affairs', label: 'Current Affairs', icon: '📰' },
        { id: 'ncert-based', label: 'NCERT Based Test', icon: '📖' }
    ];

    const subjects = [
        { id: 'polity', label: 'Indian Polity', icon: '⚖️' },
        { id: 'history', label: 'History', icon: '🏛️' },
        { id: 'geography', label: 'Geography', icon: '🌍' },
        { id: 'economy', label: 'Economy', icon: '💰' },
        { id: 'environment', label: 'Environment', icon: '🌱' },
        { id: 'science', label: 'Science & Tech', icon: '🔬' }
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
        ],
        'environment': [
            { id: 41, question: 'Which gas is primarily responsible for global warming?', options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'], answer: 'Carbon Dioxide' },
            { id: 42, question: 'The Montreal Protocol deals with?', options: ['Climate Change', 'Ozone Layer Depletion', 'Biodiversity', 'Desertification'], answer: 'Ozone Layer Depletion' },
        ],
        'science': [
            { id: 51, question: 'What is the SI unit of electric current?', options: ['Volt', 'Ampere', 'Ohm', 'Watt'], answer: 'Ampere' },
            { id: 52, question: 'Which vitamin is produced when skin is exposed to sunlight?', options: ['Vitamin A', 'Vitamin B', 'Vitamin C', 'Vitamin D'], answer: 'Vitamin D' },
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

    const currentAffairsQuestions = [
        { id: 1, question: 'Who is the current Chief Justice of India (as of 2024)?', options: ['D.Y. Chandrachud', 'N.V. Ramana', 'U.U. Lalit', 'S.A. Bobde'], answer: 'D.Y. Chandrachud' },
        { id: 2, question: 'Which country hosted the G20 Summit in 2023?', options: ['India', 'Indonesia', 'Italy', 'Japan'], answer: 'India' },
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

    const ncertTests = [
        {
            id: 1,
            title: 'NCERT Class 6-10 - Science Complete',
            description: 'Comprehensive test covering NCERT Science syllabus',
            duration: '60 min',
            totalQuestions: 50,
            difficulty: 'Easy',
            questions: [
                { id: 1, question: 'What is the SI unit of force?', options: ['Joule', 'Newton', 'Watt', 'Pascal'], answer: 'Newton' },
            ]
        },
    ];

    const handleFilterChange = (e) => {
        const { id, value } = e.target;
        const filterKey = id.replace('Filter', '');
        setFilters(prev => ({ ...prev, [filterKey]: value }));
    };

    const clearFilters = () => {
        setFilters({ exam: 'All Exams', type: 'All Types', difficulty: 'All Levels' });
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

    const changeMonth = (direction) => {
        setCurrentMonth(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(prev.getMonth() + direction);
            return newDate;
        });
    };

    const selectDate = (day) => {
        const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        setSelectedDate(newDate);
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
        if (activeCategory === 'ncert-based' && selectedTest) {
            return selectedTest.questions;
        }
        switch (activeCategory) {
            case 'subjectwise-test':
                return questionsBySubject[activeSubject];
            case 'daily-test':
                return dailyTestQuestions;
            case 'csat':
                return csatQuestions;
            case 'current-affairs':
                return currentAffairsQuestions;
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
        if (activeCategory === 'ncert-based' && selectedTest) {
            return selectedTest.title;
        }
        return testCategories.find(c => c.id === activeCategory)?.label || '';
    };

    const shouldShowQuestions = ['subjectwise-test', 'daily-test', 'csat', 'current-affairs'].includes(activeCategory) ||
        (activeCategory === 'full-length-test' && selectedTest) ||
        (activeCategory === 'ncert-based' && selectedTest);

    const shouldShowTestCards = (activeCategory === 'full-length-test' || activeCategory === 'ncert-based') && !selectedTest;

    return (
        <main>
            <section className="page-title-section" style={{ background: "url('/images/mocktest.webp') center center/cover no-repeat" }}>
                <div className="page-title-container">
                    <h1 className="page-title">Mock Tests</h1>
                </div>
            </section>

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
                                <option>All Exams</option>
                                <option>UPSC</option>
                                <option>MPSC</option>
                                <option>BPSC</option>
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

                    <div className="test-questions-content" style={{ display: 'flex', gap: '2rem' }}>
                        {shouldShowQuestions ? (
                            <>
                                <div style={{ flex: 1 }}>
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
                                        {(activeCategory === 'full-length-test' || activeCategory === 'ncert-based') && selectedTest && (
                                            <button className="btn-back-to-list" onClick={backToTestList}>Back to Tests</button>
                                        )}
                                    </div>
                                </div>
                                {activeCategory === 'daily-test' && (
                                    <DailyTestCalendar
                                        selectedDate={selectedDate}
                                        currentMonth={currentMonth}
                                        onDateSelect={selectDate}
                                        onMonthChange={changeMonth}
                                    />
                                )}
                            </>
                        ) : shouldShowTestCards ? (
                            <>
                                <h2 className="content-title">{getCategoryTitle()}</h2>
                                <div className="test-cards-grid">
                                    {(activeCategory === 'full-length-test' ? fullLengthTests : ncertTests).map(test => (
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
                                <p>Choose from Daily Test, Subjectwise Test, Full Length Test, CSAT, Current Affairs, or NCERT Based Test</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default MockTestPage;
