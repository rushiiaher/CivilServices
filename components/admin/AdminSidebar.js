"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const navItems = [
    { label: "Dashboard", href: "/admin", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
    { label: "Exams", href: "/admin/exams", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
    { label: "PYQ", href: "/admin/pyq", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
    { label: "Study Materials", href: "/admin/study-materials", icon: "M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" },
    { label: "Mock Tests", href: "/admin/mock-tests", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" },
    { label: "Current Affairs", href: "/admin/current-affairs", icon: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" },
    { label: "Blog", href: "/admin/blog", icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" },
    { label: "Toppers Strategy", href: "/admin/toppers", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
    { label: "Live Classes", href: "/admin/live-classes", icon: "M15 10l4.553-2.069A1 1 0 0121 8.82v6.361a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" },
    { label: "Applications", href: "/admin/applications", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = async () => {
        await fetch("/api/admin/auth", { method: "DELETE" });
        router.push("/admin/login");
    };

    const isActive = (href) => {
        if (href === "/admin") return pathname === "/admin";
        return pathname.startsWith(href);
    };

    return (
        <aside style={{
            width: "260px",
            minHeight: "100vh",
            background: "linear-gradient(180deg, #1e3a5f 0%, #16304f 100%)",
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            left: 0,
            top: 0,
            bottom: 0,
            zIndex: 100,
            boxShadow: "4px 0 15px rgba(0,0,0,0.2)",
            overflowY: "auto"
        }}>
            {/* Brand */}
            <div style={{
                padding: "1.5rem",
                borderBottom: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem"
            }}>
                <div style={{
                    width: "42px", height: "42px",
                    background: "#ffb606",
                    borderRadius: "10px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0
                }}>
                    <svg width="22" height="22" fill="none" stroke="#1e3a5f" viewBox="0 0 24 24" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                    </svg>
                </div>
                <div>
                    <p style={{ color: "white", fontWeight: "700", fontSize: "0.95rem", margin: 0 }}>Civil Services Hub</p>
                    <p style={{ color: "#90cdf4", fontSize: "0.75rem", margin: 0 }}>Admin Panel</p>
                </div>
            </div>

            {/* Navigation */}
            <nav style={{ flex: 1, padding: "1rem 0" }}>
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.75rem",
                            padding: "0.75rem 1.5rem",
                            color: isActive(item.href) ? "#ffb606" : "rgba(255,255,255,0.75)",
                            background: isActive(item.href) ? "rgba(255,182,6,0.12)" : "transparent",
                            borderLeft: isActive(item.href) ? "3px solid #ffb606" : "3px solid transparent",
                            textDecoration: "none",
                            fontSize: "0.9rem",
                            fontWeight: isActive(item.href) ? "600" : "400",
                            transition: "all 0.15s",
                        }}
                        onMouseEnter={(e) => { if (!isActive(item.href)) { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.color = "white"; } }}
                        onMouseLeave={(e) => { if (!isActive(item.href)) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.75)"; } }}
                    >
                        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8" style={{ flexShrink: 0 }}>
                            <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                        </svg>
                        {item.label}
                    </Link>
                ))}
            </nav>

            {/* Footer / Logout */}
            <div style={{ padding: "1rem 1.5rem", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                <a
                    href="/"
                    target="_blank"
                    style={{
                        display: "flex", alignItems: "center", gap: "0.75rem",
                        color: "rgba(255,255,255,0.6)", textDecoration: "none",
                        fontSize: "0.85rem", marginBottom: "0.75rem"
                    }}
                >
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    View Website
                </a>
                <button
                    onClick={handleLogout}
                    style={{
                        width: "100%",
                        padding: "0.65rem",
                        background: "rgba(252,129,129,0.15)",
                        border: "1px solid rgba(252,129,129,0.3)",
                        borderRadius: "8px",
                        color: "#fc8181",
                        fontSize: "0.875rem",
                        fontWeight: "600",
                        cursor: "pointer",
                        display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem"
                    }}
                >
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                </button>
            </div>
        </aside>
    );
}
