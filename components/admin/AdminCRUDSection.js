"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const statusColors = {
    true: { bg: "#c6f6d5", color: "#276749" },
    false: { bg: "#fed7d7", color: "#9b2c2c" },
    active: { bg: "#bee3f8", color: "#2a69ac" },
};

export default function AdminCRUDSection({
    title,
    apiPath,
    columns,       // [{key, label, type?}]  type = 'badge', 'boolean', 'truncate'
    newHref,
    editHref,      // fn(item) => href string
    displayName,   // fn(item) => string for delete confirm
}) {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(null);
    const [toast, setToast] = useState(null);

    const showToast = (msg, type = "success") => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    };

    useEffect(() => {
        fetch(apiPath)
            .then((r) => r.json())
            .then((d) => { setItems(d); setLoading(false); })
            .catch(() => setLoading(false));
    }, [apiPath]);

    const handleDelete = async (item) => {
        if (!confirm(`Delete "${displayName(item)}"? This cannot be undone.`)) return;
        setDeleting(item.id);
        const res = await fetch(`${apiPath}/${item.id}`, { method: "DELETE" });
        if (res.ok) {
            setItems((prev) => prev.filter((i) => i.id !== item.id));
            showToast("Deleted successfully");
        } else {
            showToast("Delete failed", "error");
        }
        setDeleting(null);
    };

    const renderCell = (item, col) => {
        const val = item[col.key];
        if (col.type === "boolean") {
            const s = val ? statusColors.true : statusColors.false;
            return <span style={{ padding: "2px 10px", borderRadius: "20px", fontSize: "0.78rem", fontWeight: "600", background: s.bg, color: s.color }}>{val ? "Yes" : "No"}</span>;
        }
        if (col.type === "published") {
            const s = val ? statusColors.true : statusColors.false;
            return <span style={{ padding: "2px 10px", borderRadius: "20px", fontSize: "0.78rem", fontWeight: "600", background: s.bg, color: s.color }}>{val ? "Published" : "Draft"}</span>;
        }
        if (col.type === "badge") {
            return <span style={{ padding: "2px 10px", borderRadius: "20px", fontSize: "0.78rem", fontWeight: "600", background: "#bee3f8", color: "#2a69ac" }}>{val}</span>;
        }
        if (col.type === "status") {
            const colorMap = {
                upcoming: { bg: "#bee3f8", color: "#2a69ac" },
                completed: { bg: "#c6f6d5", color: "#276749" },
                live: { bg: "#fed7e2", color: "#97266d" },
                Submitted: { bg: "#bee3f8", color: "#2a69ac" },
                "Under Review": { bg: "#fefcbf", color: "#744210" },
                Shortlisted: { bg: "#c6f6d5", color: "#276749" },
                Selected: { bg: "#c6f6d5", color: "#276749" },
                Rejected: { bg: "#fed7d7", color: "#9b2c2c" },
            };
            const s = colorMap[val] || { bg: "#e2e8f0", color: "#4a5568" };
            return <span style={{ padding: "2px 10px", borderRadius: "20px", fontSize: "0.78rem", fontWeight: "600", ...s }}>{val || "—"}</span>;
        }
        if (col.type === "truncate") {
            return <span title={val} style={{ display: "block", maxWidth: "250px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{val || "—"}</span>;
        }
        return val || "—";
    };

    return (
        <div style={{ padding: "2.5rem", fontFamily: "'Segoe UI', sans-serif", position: "relative" }}>
            {/* Toast */}
            {toast && (
                <div style={{
                    position: "fixed", top: "1.5rem", right: "1.5rem", zIndex: 9999,
                    background: toast.type === "error" ? "#fff5f5" : "#f0fff4",
                    border: `1px solid ${toast.type === "error" ? "#fc8181" : "#68d391"}`,
                    borderRadius: "8px", padding: "0.85rem 1.25rem",
                    color: toast.type === "error" ? "#c53030" : "#276749",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontWeight: "600", fontSize: "0.875rem"
                }}>
                    {toast.type === "error" ? "❌" : "✅"} {toast.msg}
                </div>
            )}

            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
                <div>
                    <h1 style={{ fontSize: "1.8rem", fontWeight: "700", color: "#1e3a5f", margin: "0 0 0.25rem" }}>{title}</h1>
                    <p style={{ color: "#718096", margin: 0 }}>{items.length} {items.length === 1 ? "item" : "items"} total</p>
                </div>
                {newHref && (
                    <Link href={newHref} style={{
                        padding: "0.75rem 1.5rem",
                        background: "#ffb606",
                        color: "#1e3a5f",
                        borderRadius: "8px",
                        textDecoration: "none",
                        fontWeight: "700",
                        fontSize: "0.9rem",
                        display: "flex", alignItems: "center", gap: "0.5rem",
                        boxShadow: "0 2px 8px rgba(255,182,6,0.3)"
                    }}>
                        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        Add New
                    </Link>
                )}
            </div>

            {/* Table */}
            <div style={{ background: "white", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.07)", border: "1px solid #edf2f7", overflow: "hidden" }}>
                {loading ? (
                    <div style={{ padding: "3rem", textAlign: "center", color: "#718096" }}>Loading...</div>
                ) : items.length === 0 ? (
                    <div style={{ padding: "3rem", textAlign: "center", color: "#718096" }}>
                        <p style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>No items yet.</p>
                        {newHref && <Link href={newHref} style={{ color: "#1e3a5f", fontWeight: "600" }}>+ Add your first item</Link>}
                    </div>
                ) : (
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
                            <thead>
                                <tr style={{ background: "#f7f8fa", borderBottom: "1px solid #edf2f7" }}>
                                    {columns.map((col) => (
                                        <th key={col.key} style={{ padding: "0.9rem 1rem", textAlign: "left", color: "#4a5568", fontWeight: "600", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.5px", whiteSpace: "nowrap" }}>
                                            {col.label}
                                        </th>
                                    ))}
                                    <th style={{ padding: "0.9rem 1rem", textAlign: "right", color: "#4a5568", fontWeight: "600", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((item, idx) => (
                                    <tr key={item.id} style={{ borderBottom: idx !== items.length - 1 ? "1px solid #edf2f7" : "none", transition: "background 0.1s" }}
                                        onMouseEnter={(e) => { e.currentTarget.style.background = "#fafbfc"; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                                    >
                                        {columns.map((col) => (
                                            <td key={col.key} style={{ padding: "0.9rem 1rem", color: "#2d3748", verticalAlign: "middle" }}>
                                                {renderCell(item, col)}
                                            </td>
                                        ))}
                                        <td style={{ padding: "0.9rem 1rem", textAlign: "right", whiteSpace: "nowrap" }}>
                                            {editHref && (
                                                <Link href={editHref(item)} style={{
                                                    padding: "0.4rem 0.9rem",
                                                    background: "#ebf8ff",
                                                    color: "#2b6cb0",
                                                    borderRadius: "6px",
                                                    textDecoration: "none",
                                                    fontSize: "0.8rem",
                                                    fontWeight: "600",
                                                    marginRight: "0.5rem"
                                                }}>
                                                    Edit
                                                </Link>
                                            )}
                                            <button
                                                onClick={() => handleDelete(item)}
                                                disabled={deleting === item.id}
                                                style={{
                                                    padding: "0.4rem 0.9rem",
                                                    background: "#fff5f5",
                                                    color: "#c53030",
                                                    border: "1px solid #feb2b2",
                                                    borderRadius: "6px",
                                                    fontSize: "0.8rem",
                                                    fontWeight: "600",
                                                    cursor: "pointer"
                                                }}
                                            >
                                                {deleting === item.id ? "..." : "Delete"}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
