"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';

const BlogDetailPage = () => {
    const params = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        if (!params?.id) return;
        fetch(`/api/admin/blog/${params.id}`)
            .then(r => {
                if (!r.ok) { setNotFound(true); setLoading(false); return null; }
                return r.json();
            })
            .then(data => {
                if (data) setPost(data);
                setLoading(false);
            })
            .catch(() => { setNotFound(true); setLoading(false); });
    }, [params?.id]);

    if (loading) return (
        <main>
            <div style={{ textAlign: 'center', padding: '6rem 2rem', color: '#718096', fontSize: '1.1rem' }}>
                Loading post...
            </div>
        </main>
    );

    if (notFound || !post) return (
        <main>
            <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
                <h2 style={{ color: '#1e3a5f', marginBottom: '1rem' }}>Post Not Found</h2>
                <Link href="/blog" style={{ color: '#2b6cb0' }}>← Back to Blog</Link>
            </div>
        </main>
    );

    const imageUrl = post.featuredImage || post.featured_image || '/images/B1.jpg';
    const displayDate = post.publishDate || post.publish_date || post.date || '';

    return (
        <main>
            <section className="page-title-section">
                <div className="page-title-container">
                    <h1 className="page-title">{post.title}</h1>
                </div>
            </section>

            <div className="blog-detail-container">
                <div className="blog-detail-wrapper">
                    <article className="blog-detail-content">
                        <div className="blog-detail-meta">
                            {post.category && (
                                <span className="detail-category">
                                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                    </svg>
                                    {post.category}
                                </span>
                            )}
                            {displayDate && (
                                <span className="detail-date">
                                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    {displayDate}
                                </span>
                            )}
                            {post.author && (
                                <span className="detail-date">
                                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    {post.author}
                                </span>
                            )}
                        </div>

                        <div className="blog-detail-image" style={{ position: 'relative', width: '100%', height: '400px', marginBottom: '2rem', borderRadius: '12px', overflow: 'hidden' }}>
                            <Image
                                src={imageUrl}
                                alt={post.title}
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                        </div>

                        {/* Short description / excerpt */}
                        {post.description && (
                            <p style={{ fontSize: '1.1rem', color: '#4a5568', fontStyle: 'italic', borderLeft: '4px solid #1e3a5f', paddingLeft: '1rem', marginBottom: '1.5rem' }}>
                                {post.description}
                            </p>
                        )}

                        {/* Full content (HTML from admin) */}
                        {post.content ? (
                            <div className="blog-detail-text" dangerouslySetInnerHTML={{ __html: post.content }} />
                        ) : (
                            <p style={{ color: '#718096' }}>No content available for this post.</p>
                        )}

                        <div className="blog-detail-footer">
                            <Link href="/blog" className="btn-back-blog">
                                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                Back to Blog
                            </Link>
                        </div>
                    </article>

                    <aside className="blog-detail-sidebar">
                        <div className="sidebar-widget">
                            <h3>Categories</h3>
                            <ul className="sidebar-list">
                                {['Indian Polity', 'Indian Economy', 'Geography', 'History', 'Environment & Ecology', 'Governance', 'International Relations', 'Internal Security', 'Science & Technology'].map(cat => (
                                    <li key={cat}><Link href="/blog">{cat}</Link></li>
                                ))}
                            </ul>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
};

export default BlogDetailPage;
