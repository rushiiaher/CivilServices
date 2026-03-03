"use client";
import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

export default function Navbar({ isHomePage = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <>
      <div className="notification-bar">
        <div className="notification-scroll">
          <p>Notification of Civil Services Examination, 2026 and Indian Forest Service Examination, 2026, scheduled to be notified on 14.01.2026, has now been postponed due to administrative reasons and the same will be notified in due course</p>
        </div>
      </div>
      <header className={isHomePage ? 'home-page' : ''}>
        <nav className={`navbar ${isHomePage ? 'home-page' : ''}`}>
          <Link href="/" className="logo">
            <div className="logo-icon">I</div>
            <div className="logo-text">
              <h1>ICSC</h1>
              <span className="logo-subtitle">Indian Civil Services Council</span>
            </div>
          </Link>
          <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
            <li><Link href="/" onClick={() => setIsOpen(false)} className={isActive('/') ? 'active' : ''}>Home</Link></li>
            <li><Link href="/about" onClick={() => setIsOpen(false)} className={isActive('/about') ? 'active' : ''}>About</Link></li>
            <li>
              <span style={{ cursor: 'pointer' }}>Exams</span>
              <ul className="dropdown">
                <li><Link href="/exams/upsc" onClick={() => setIsOpen(false)}>UPSC</Link></li>
                <li><Link href="/exams/mpsc" onClick={() => setIsOpen(false)}>MPSC</Link></li>
                <li><Link href="/exams/bpsc" onClick={() => setIsOpen(false)}>BPSC</Link></li>
              </ul>
            </li>
            <li><Link href="/pyq" onClick={() => setIsOpen(false)} className={isActive('/pyq') ? 'active' : ''}>PYQ</Link></li>
            <li><Link href="/study-materials" onClick={() => setIsOpen(false)} className={isActive('/study-materials') ? 'active' : ''}>Study Material</Link></li>
            <li><Link href="/mock-test" onClick={() => setIsOpen(false)} className={isActive('/mock-test') ? 'active' : ''}>Mock Test</Link></li>
            <li><Link href="/current-affairs" onClick={() => setIsOpen(false)} className={isActive('/current-affairs') ? 'active' : ''}>Current Affairs</Link></li>
            <li><Link href="/blog" onClick={() => setIsOpen(false)} className={isActive('/blog') ? 'active' : ''}>Blog</Link></li>
            <li><Link href="/toppers-strategy" onClick={() => setIsOpen(false)} className={isActive('/toppers-strategy') ? 'active' : ''}>Toppers Strategy</Link></li>
            <li><Link href="/live-class" onClick={() => setIsOpen(false)} className={isActive('/live-class') ? 'active' : ''}>Live Class</Link></li>
            <li><Link href="/apply" onClick={() => setIsOpen(false)} className={isActive('/apply') ? 'active' : ''}>Apply</Link></li>
          </ul>
        </nav>
      </header>
    </>
  );
}
