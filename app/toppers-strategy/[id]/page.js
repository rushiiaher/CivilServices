"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';

const TopperDetailPage = () => {
    const params = useParams();
    const id = parseInt(params.id) || 1;
    const [activeTab, setActiveTab] = useState('about');

    const toppers = {
        1: {
            name: 'Aditya Srivastava',
            exam: 'UPSC',
            year: '2024',
            rank: 'AIR 1',
            image: '/images/aditya srivast.avif',
            biography: 'Aditya Srivastava, a resident of Lucknow, Uttar Pradesh, secured the All India Rank 1 in the UPSC Civil Services Examination 2023-24. He is an electrical engineering graduate from IIT Kanpur.',
            detailed_strategy: `
                <h2>Preparation Journey</h2>
                <p>Consistent hard work and a focused approach were the key elements of my journey. I started my preparation with a clear understanding of the UPSC syllabus and analyzed previous years question papers to grasp the examination's demands.</p>
                
                <h2>Subject-wise Approach</h2>
                <p><strong>General Studies:</strong> I relied heavily on NCERTs for foundational concepts. For advanced topics, I stick to standard textbooks like Laxmikanth for Polity and Spectrum for Modern History.</p>
                <p><strong>Current Affairs:</strong> Daily newspaper reading (The Hindu) and one monthly magazine were sufficient for me. I made concise notes on current events relevant to the syllabus.</p>
                
                <h2>The Importance of Answer Writing</h2>
                <p>I believe that answer writing is an art that needs daily practice. I started writing answers from the very beginning. Focusing on structure, presentation, and including diagrams helped me immensely in scoring high in the Mains.</p>
                
                <h2>Message to Aspirants</h2>
                <p>Stay consistent and don't lose hope during the low phases. Believe in your strategy and revise your materials multiple times rather than reading new books in the final stages.</p>
            `,
            booklist: [
                { name: 'Indian Polity', author: 'M. Laxmikanth', status: 'Essential' },
                { name: 'Modern History', author: 'Spectrum', status: 'Essential' },
                { name: 'Indian Economy', author: 'Ramesh Singh', status: 'Strongly Recommended' },
                { name: 'Certificate Physical and Human Geography', author: 'G.C. Leong', status: 'Essential' },
                { name: 'Environment', author: 'Shankar IAS', status: 'Essential' },
                { name: 'Ancient & Medieval History', author: 'Old NCERTs', status: 'Reference' }
            ],
            notes: [
                { title: 'Ethics (GS-4) Case Studies Notes', type: 'PDF', size: '2.4 MB' },
                { title: 'Modern History Timeline - Hand-written', type: 'PDF', size: '5.1 MB' },
                { title: 'International Relations Short Notes', type: 'PDF', size: '1.8 MB' }
            ],
            video_urls: [
                'https://www.youtube.com/embed/LVlOH1EwD7o',
                'https://www.youtube.com/embed/x-lQHcFxzIU'
            ]
        },
        2: {
            name: 'Animesh Pradhan',
            exam: 'UPSC',
            year: '2024',
            rank: 'AIR 2',
            image: '/images/animesh.webp',
            biography: 'Animesh Pradhan, hailing from Odisha, achieved AIR 2 in UPSC CSE 2023-24. He completed his B.Tech in Computer Science from NIT Rourkela.',
            detailed_strategy: `
                <h2>My Philosophy</h2>
                <p>Limited resources and unlimited revisions was my mantra. I never overwhelmed myself with too many books. I ensured that whatever I read, I mastered it.</p>
                
                <h2>Exam Strategy</h2>
                <p><strong>Prelims:</strong> Practicing 50+ mock tests helped me manage time and improve accuracy. I focused on analyzing my mistakes after every test.</p>
                <p><strong>Optional Subject:</strong> Choose an optional you are passionate about. It constitutes a major part of your Mains score, so give it the time it deserves.</p>
                
                <h2>Overcoming Challenges</h2>
                <p>Preparation can be mentally taxing. I made sure to take short breaks and pursued my hobbies to keep my mind fresh. Support from family and friends is crucial.</p>
            `,
            booklist: [
                { name: 'Indian Polity', author: 'M. Laxmikanth', status: 'Essential' },
                { name: 'History of Modern India', author: 'Bipan Chandra', status: 'Conceptual' },
                { name: 'Indian Economy', author: 'Vivek Singh', status: 'Strongly Recommended' },
                { name: 'Geography NCERTs (Class 6-12)', author: 'NCERT', status: 'Foundation' },
                { name: 'Art and Culture', author: 'Nitin Singhania', status: 'Essential' }
            ],
            notes: [
                { title: 'GS Paper 2 - Governance & Polity Notes', type: 'PDF', size: '3.2 MB' },
                { title: 'Economy Concept Mindmaps', type: 'PDF', size: '4.5 MB' },
                { title: 'Current Affairs Monthly Compilation (2023)', type: 'PDF', size: '12.0 MB' }
            ],
            video_urls: ['https://www.youtube.com/embed/e0FC6sflqxA']
        },
        3: {
            name: 'Shreya Shree',
            exam: 'BPSC',
            year: '2024',
            rank: 'Rank 1',
            image: '/images/t3.jpg',
            biography: 'Shreya Shree topped the 68th BPSC examination. Her dedication towards state service has been an inspiration for many aspirants in Bihar.',
            detailed_strategy: `
                <h2>BPSC Specific Strategy</h2>
                <p>BPSC requires a deep understanding of Bihar's history, geography, and economy. I spent significant time researching state-specific data and government schemes.</p>
                
                <h2>General Studies</h2>
                <p>The standard books for UPSC also work for BPSC, but the focus area differs slightly. I practiced a lot of previous year BPSC papers to understand the pattern change over the years.</p>
                
                <h2>Interview Preparation</h2>
                <p>Be honest and confident. The personality test is about your overall perspective and decision-making ability. Stay updated with current socio-economic issues of the state.</p>
            `,
            booklist: [
                { name: 'Bihar General Knowledge', author: 'Crown Publication', status: 'Must Read' },
                { name: 'Indian Polity', author: 'M. Laxmikanth', status: 'Essential' },
                { name: 'General Science for BPSC', author: 'Lucent', status: 'Very Important' },
                { name: 'Modern History of India & Bihar', author: 'Imtiaz Ahmad', status: 'Essential' },
                { name: 'Economic Survey of Bihar', author: 'Govt Website', status: 'Latest Copy' }
            ],
            notes: [
                { title: 'Bihar Specific History Notes', type: 'PDF', size: '1.5 MB' },
                { title: 'BPSC Syllabus & Previous Year Analysis', type: 'PDF', size: '2.1 MB' },
                { title: 'Public Administration Optional Notes', type: 'PDF', size: '8.4 MB' }
            ],
            video_urls: ['https://www.youtube.com/embed/M0H_0OyE2B0']
        },
        4: {
            name: 'Pramod Chougule',
            exam: 'MPSC',
            year: '2023',
            rank: 'Rank 1',
            image: '/images/pramod.avif',
            biography: 'Pramod Chougule secured the first rank in MPSC 2020 and 2021. He is known for his consistent performance in the state competitive exams.',
            detailed_strategy: `
                <h2>Cracking MPSC</h2>
                <p>Consistency is everything. I maintained a strict schedule for two years. Making my own handwritten notes for MPSC syllabus was the turning point for me.</p>
                
                <h2>Prelims vs Mains</h2>
                <p>Prelims is about facts and speed. Mains is about depth and analytical thinking. I shifted my focus to descriptive answer writing as soon as the MPSC pattern updated.</p>
                
                <h2>Revision</h2>
                <p>I used to dedicate one full day of the week solely for revision. It ensures that the information stays in long-term memory.</p>
            `,
            booklist: [
                { name: 'Maharashtra History', author: 'Kathare / Gatkal', status: 'Essential' },
                { name: 'Indian Polity', author: 'M. Laxmikanth', status: 'Essential' },
                { name: 'Maharashtra Geography', author: 'A.B. Savadi', status: 'Must Read' },
                { name: 'Indian Economy', author: 'Ranjan Kolambe / Desale', status: 'Strongly Recommended' },
                { name: 'General Science', author: 'Dr. Sachin Bhalke', status: 'Reference' }
            ],
            notes: [
                { title: 'Maharashtra State Board Summary (History)', type: 'PDF', size: '3.8 MB' },
                { title: 'MPSC Rajyaseva Answer Writing Practice', type: 'PDF', size: '6.2 MB' },
                { title: 'Marathi Grammar Short Notes', type: 'PDF', size: '1.2 MB' }
            ],
            video_urls: ['https://www.youtube.com/embed/s6RgJfRdYOs']
        }
    };

    const topper = toppers[id] || toppers[1];

    const tabs = [
        { id: 'about', label: 'About' },
        { id: 'strategy', label: 'Strategy' },
        { id: 'booklist', label: 'Booklist' },
        { id: 'notes', label: 'Notes' },
        { id: 'video', label: 'Video' },
    ];

    return (
        <main style={{ background: '#fdfdfd' }}>
            <div className="topper-detail-container">
                <Link href="/toppers-strategy" className="back-link">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="19" y1="12" x2="5" y2="12"></line>
                        <polyline points="12 19 5 12 12 5"></polyline>
                    </svg>
                    Back to All Toppers
                </Link>

                <div className="topper-header-card">
                    <div className="topper-detail-image">
                        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                            <Image
                                src={topper.image}
                                alt={topper.name}
                                fill
                                style={{ objectFit: 'cover', objectPosition: 'top' }}
                            />
                        </div>
                    </div>
                    <div className="topper-header-info">
                        <h1>{topper.name}</h1>
                        <span className="rank-text">{topper.rank}</span>
                        <div className="topper-header-meta">
                            <span><strong>Exam:</strong> {topper.exam}</span>
                            <span><strong>Year:</strong> {topper.year}</span>
                        </div>
                        <p className="topper-bio">{topper.biography}</p>
                    </div>
                </div>

                <div className="topper-tabs-container">
                    <div className="topper-tabs">
                        {tabs.map(tab => (
                            <div
                                key={tab.id}
                                className={`topper-tab ${activeTab === tab.id ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                {tab.label}
                            </div>
                        ))}
                    </div>
                </div>

                {activeTab === 'about' && (
                    <div className="tab-content active strategy-content">
                        <h2>About {topper.name}</h2>
                        <p>{topper.biography}</p>
                        <div className="educational-bg-section">
                            <h3>Educational Background</h3>
                            <p>Graduate from representative institution.</p>
                        </div>
                    </div>
                )}

                {activeTab === 'strategy' && (
                    <div className="tab-content active strategy-content">
                        <h2>My Strategy</h2>
                        <div dangerouslySetInnerHTML={{ __html: topper.detailed_strategy }} />
                    </div>
                )}

                {activeTab === 'booklist' && (
                    <div className="tab-content active strategy-content">
                        <h2>Recommended Booklist</h2>
                        <div className="booklist-container">
                            {topper.booklist.map((book, index) => (
                                <div key={index} className="booklist-item" style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid #eee' }}>
                                    <span><strong>{book.name}</strong> by {book.author}</span>
                                    <span style={{ color: '#ffb606', fontWeight: 'bold' }}>{book.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'notes' && (
                    <div className="tab-content active strategy-content">
                        <h2>Shared Study Notes</h2>
                        <p>Download the exclusive notes shared by {topper.name} for your preparation.</p>
                        <div className="notes-container" style={{ marginTop: '2rem' }}>
                            {topper.notes.map((note, index) => (
                                <div key={index} className="note-card" style={{
                                    background: '#f8f9fa',
                                    padding: '1.5rem',
                                    borderRadius: '12px',
                                    marginBottom: '1rem',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    border: '1px solid #eee'
                                }}>
                                    <div>
                                        <h4 style={{ margin: 0, color: '#1e3a5f', fontSize: '1.1rem' }}>{note.title}</h4>
                                        <span style={{ fontSize: '0.85rem', color: '#666' }}>{note.type} • {note.size}</span>
                                    </div>
                                    <button className="btn-download" style={{
                                        padding: '0.6rem 1.2rem',
                                        fontSize: '0.85rem',
                                        width: 'auto',
                                        flex: 'none'
                                    }}>
                                        Download Now
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'video' && (
                    <div className="tab-content active strategy-content">
                        <h2>Strategy & Interview Videos</h2>
                        <div className="videos-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                            gap: '2.5rem',
                            marginTop: '2rem'
                        }}>
                            {topper.video_urls.map((url, index) => (
                                <div key={index} className="video-container" style={{
                                    position: 'relative',
                                    paddingBottom: '65%',
                                    height: 0,
                                    overflow: 'hidden',
                                    borderRadius: '20px',
                                    boxShadow: '0 15px 35px rgba(0,0,0,0.12)',
                                    background: '#000'
                                }}>
                                    <iframe
                                        src={url}
                                        title="Topper Strategy Video"
                                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
};

export default TopperDetailPage;
