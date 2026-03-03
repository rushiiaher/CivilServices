"use client";
import { useState, useEffect } from "react";

const SECTIONS = [
    { key: "blog", label: "Blog Posts", href: "/admin/blog", color: "#4299e1", icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z", newHref: "/admin/blog/new", newLabel: "New Blog Post" },
    { key: "pyq", label: "PYQ Papers", href: "/admin/pyq", color: "#48bb78", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", newHref: "/admin/pyq/new", newLabel: "Add PYQ Paper" },
    { key: "study-materials", label: "Study Materials", href: "/admin/study-materials", color: "#ed8936", icon: "M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z", newHref: "/admin/study-materials/new", newLabel: "Upload Material" },
    { key: "mock-tests", label: "Mock Tests", href: "/admin/mock-tests", color: "#9f7aea", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4", newHref: "/admin/mock-tests/new", newLabel: "Create Mock Test" },
    { key: "current-affairs", label: "Current Affairs", href: "/admin/current-affairs", color: "#f6ad55", icon: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z", newHref: "/admin/current-affairs/new", newLabel: "Add Article" },
    { key: "toppers", label: "Toppers", href: "/admin/toppers", color: "#fc8181", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", newHref: "/admin/toppers/new", newLabel: "Add Topper" },
    { key: "live-classes", label: "Live Classes", href: "/admin/live-classes", color: "#76e4f7", icon: "M15 10l4.553-2.069A1 1 0 0121 8.82v6.361a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z", newHref: "/admin/live-classes/new", newLabel: "Schedule Class" },
    { key: "applications", label: "Applications", href: "/admin/applications", color: "#68d391", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2", newHref: null, newLabel: null },
];

export default function AdminDashboard() {
    const [counts, setCounts] = useState({});

    useEffect(() => {
        SECTIONS.forEach(s => {
            fetch(`/api/admin/${s.key}`)
                .then(r => r.json())
                .then(data => setCounts(prev => ({ ...prev, [s.key]: Array.isArray(data) ? data.length : 0 })))
                .catch(() => { });
        });
    }, []);

    return (
        <div style={{ padding: "2.5rem", fontFamily: "'Segoe UI', sans-serif" }}>
            <div style={{ marginBottom: "2rem" }}>
                <h1 style={{ fontSize: "1.8rem", fontWeight: "700", color: "#1e3a5f", margin: "0 0 0.25rem" }}>Dashboard</h1>
                <p style={{ color: "#718096", margin: 0 }}>Welcome back! Here's an overview of your content.</p>
            </div>

            {/* Stats Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.25rem", marginBottom: "2.5rem" }}>
                {SECTIONS.map((s) => (
                    <a key={s.key} href={s.href} style={{ textDecoration: "none" }}>
                        <div style={{ background: "white", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.07)", display: "flex", alignItems: "center", gap: "1rem", border: "1px solid #edf2f7", transition: "transform 0.15s, box-shadow 0.15s", cursor: "pointer" }}>
                            <div style={{ width: "48px", height: "48px", background: s.color + "22", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                <svg width="22" height="22" fill="none" stroke={s.color} viewBox="0 0 24 24" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
                                </svg>
                            </div>
                            <div>
                                <p style={{ fontSize: "1.8rem", fontWeight: "700", color: "#2d3748", margin: "0 0 0.1rem" }}>{counts[s.key] ?? "—"}</p>
                                <p style={{ fontSize: "0.8rem", color: "#718096", margin: 0 }}>{s.label}</p>
                            </div>
                        </div>
                    </a>
                ))}
            </div>

            {/* Quick Actions */}
            <div style={{ background: "white", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.07)", border: "1px solid #edf2f7" }}>
                <h2 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#2d3748", margin: "0 0 1.25rem" }}>Quick Actions</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.75rem" }}>
                    {SECTIONS.filter(s => s.newHref).map((s) => (
                        <a key={s.key} href={s.newHref} style={{ padding: "0.85rem 1rem", background: s.color + "15", border: `1px solid ${s.color}44`, borderRadius: "8px", color: "#2d3748", textDecoration: "none", fontSize: "0.85rem", fontWeight: "600", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <span style={{ fontSize: "1rem", color: s.color }}>+</span> {s.newLabel}
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}
