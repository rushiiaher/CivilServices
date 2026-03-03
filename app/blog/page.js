"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const BlogPage = () => {
    const [categoryFilter, setCategoryFilter] = useState('');
    const [monthFilter, setMonthFilter] = useState('');
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetch('/api/admin/blog')
            .then(r => r.json())
            .then(data => setPosts(data.filter(p => p.isPublished !== false)))
            .catch(() => setPosts([]));
    }, []);

    const filteredPosts = posts.filter(post => {
        return (categoryFilter === '' || post.category === categoryFilter) &&
            (monthFilter === '' || post.month === monthFilter);
    });

    const categories = [
        'Indian Polity', 'Indian Economy', 'Geography', 'History',
        'Environment & Ecology', 'Governance', 'International Relations', 'Internal Security'
    ];

    const archives = [
        'September 2025', 'August 2025', 'July 2025', 'June 2025',
        'May 2025', 'March 2025', 'January 2025'
    ];

    return (
        <main>
            <section className="page-title-section">
                <div className="page-title-container">
                    <h1 className="page-title">Blog</h1>
                </div>
            </section>

            <div className="blog-intro-section">
                <div className="blog-intro-content">
                    <h2>Your Gateway to UPSC Success</h2>
                    <p>Explore expert insights, proven strategies, and comprehensive study materials designed to help you excel in the Civil Services Examination. From Indian Polity to Current Affairs, we cover every subject you need to master.</p>
                </div>
            </div>

            <div className="blog-page-container">
                <div className="blog-content-wrapper">
                    <div className="blog-posts">
                        {filteredPosts.length === 0 ? (
                            <p style={{ gridColumn: '1/-1', textAlign: 'center', color: '#666', padding: '2rem' }}>No posts found for this filter.</p>
                        ) : (
                            filteredPosts.map(post => (
                                <div key={post.id} className="blog-post-card">
                                    <div className="blog-post-image">
                                        <div style={{ position: 'relative', width: '100%', height: '200px' }}>
                                            <Image
                                                src={post.featuredImage || post.featured_image || '/images/B1.jpg'}
                                                alt={post.title}
                                                fill
                                                style={{ objectFit: 'cover' }}
                                            />
                                        </div>
                                    </div>
                                    <div className="blog-post-content">
                                        <h3>{post.title}</h3>
                                        <p>{post.description || post.desc}</p>
                                        <div className="blog-post-meta">
                                            <span className="blog-category">
                                                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                                                </svg>
                                                {post.category}
                                            </span>
                                            <span className="blog-date">
                                                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                                </svg>
                                                {post.publishDate || post.publish_date || post.date || ''}
                                            </span>
                                        </div>
                                        <Link href={`/blog/${post.id}`} className="blog-read-more">
                                            Read More
                                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <aside className="blog-sidebar-new">
                        <div className="sidebar-widget">
                            <h3>Categories</h3>
                            <ul className="sidebar-list">
                                <li>
                                    <button
                                        onClick={() => setCategoryFilter('')}
                                        className={categoryFilter === '' ? 'active' : ''}
                                        style={{ background: 'none', border: 'none', color: 'inherit', font: 'inherit', cursor: 'pointer', textAlign: 'left', width: '100%', padding: '0.5rem 0' }}
                                    >
                                        All Posts
                                    </button>
                                </li>
                                {categories.map(cat => (
                                    <li key={cat}>
                                        <button
                                            onClick={() => setCategoryFilter(cat)}
                                            className={categoryFilter === cat ? 'active' : ''}
                                            style={{ background: 'none', border: 'none', color: 'inherit', font: 'inherit', cursor: 'pointer', textAlign: 'left', width: '100%', padding: '0.5rem 0' }}
                                        >
                                            {cat}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="sidebar-widget">
                            <h3>Archives</h3>
                            <ul className="sidebar-list">
                                {archives.map(arch => (
                                    <li key={arch}>
                                        <button
                                            onClick={() => setMonthFilter(arch)}
                                            className={monthFilter === arch ? 'active' : ''}
                                            style={{ background: 'none', border: 'none', color: 'inherit', font: 'inherit', cursor: 'pointer', textAlign: 'left', width: '100%', padding: '0.5rem 0' }}
                                        >
                                            {arch}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
};

export default BlogPage;
