"use client";
import { useState, useEffect } from "react";

const STATUS_OPTIONS = ["Submitted", "Under Review", "Documents Verified", "Shortlisted", "Test Scheduled", "Selected", "Rejected", "Waitlisted"];
const STATUS_COLORS = {
    "Submitted": { bg: "#bee3f8", color: "#2a69ac" },
    "Under Review": { bg: "#fefcbf", color: "#744210" },
    "Documents Verified": { bg: "#e9d8fd", color: "#553c9a" },
    "Shortlisted": { bg: "#c6f6d5", color: "#276749" },
    "Test Scheduled": { bg: "#feebc8", color: "#7b341e" },
    "Selected": { bg: "#c6f6d5", color: "#276749" },
    "Rejected": { bg: "#fed7d7", color: "#9b2c2c" },
    "Waitlisted": { bg: "#e2e8f0", color: "#4a5568" },
};

export default function AdminApplicationsPage() {
    const [apps, setApps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);
    const [newStatus, setNewStatus] = useState("");
    const [saving, setSaving] = useState(false);
    const [toast, setToast] = useState(null);

    const showToast = (msg, type = "success") => { setToast({ msg, type }); setTimeout(() => setToast(null), 3000); };

    useEffect(() => {
        fetch("/api/admin/applications").then(r => r.json()).then(d => { setApps(d); setLoading(false); }).catch(() => setLoading(false));
    }, []);

    const openDetail = (app) => { setSelected(app); setNewStatus(app.status || "Submitted"); };
    const closeDetail = () => setSelected(null);

    const saveStatus = async () => {
        setSaving(true);
        const res = await fetch(`/api/admin/applications/${selected.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: newStatus }) });
        if (res.ok) {
            const updated = await res.json();
            setApps(prev => prev.map(a => a.id === updated.id ? updated : a));
            setSelected(updated);
            showToast("Status updated");
        } else { showToast("Update failed", "error"); }
        setSaving(false);
    };

    return (
        <div style={{ padding: "2.5rem", fontFamily: "'Segoe UI', sans-serif" }}>
            {toast && (<div style={{ position: "fixed", top: "1.5rem", right: "1.5rem", zIndex: 9999, background: toast.type === "error" ? "#fff5f5" : "#f0fff4", border: `1px solid ${toast.type === "error" ? "#fc8181" : "#68d391"}`, borderRadius: "8px", padding: "0.85rem 1.25rem", color: toast.type === "error" ? "#c53030" : "#276749", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontWeight: "600", fontSize: "0.875rem" }}>{toast.type === "error" ? "❌" : "✅"} {toast.msg}</div>)}

            <div style={{ marginBottom: "2rem" }}>
                <h1 style={{ fontSize: "1.8rem", fontWeight: "700", color: "#1e3a5f", margin: "0 0 0.25rem" }}>Coaching Applications</h1>
                <p style={{ color: "#718096", margin: 0 }}>{apps.length} total applications received</p>
            </div>

            {/* Detail Modal */}
            {selected && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
                    <div style={{ background: "white", borderRadius: "16px", width: "100%", maxWidth: "680px", maxHeight: "90vh", overflowY: "auto", padding: "2rem" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                            <h2 style={{ margin: 0, color: "#1e3a5f", fontSize: "1.3rem" }}>Application Detail</h2>
                            <button onClick={closeDetail} style={{ background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer", color: "#718096" }}>×</button>
                        </div>
                        {/* Fields */}
                        {[
                            ["Applicant Name", selected.applicantName || selected.name],
                            ["Email", selected.email], ["Phone", selected.phone],
                            ["Target Exam", selected.targetExam], ["Optional Subject", selected.optionalSubject],
                            ["Annual Family Income", selected.annualFamilyIncome],
                            ["State", selected.state], ["District", selected.district],
                            ["Qualification", selected.qualification],
                            ["Submitted At", selected.submittedAt ? new Date(selected.submittedAt).toLocaleString() : "—"],
                        ].map(([label, val]) => val ? (
                            <div key={label} style={{ display: "flex", gap: "1rem", marginBottom: "0.75rem", borderBottom: "1px solid #f0f0f0", paddingBottom: "0.75rem" }}>
                                <span style={{ fontWeight: "600", color: "#4a5568", minWidth: "180px", fontSize: "0.875rem" }}>{label}</span>
                                <span style={{ color: "#2d3748", fontSize: "0.875rem" }}>{val}</span>
                            </div>
                        ) : null)}
                        {selected.statementOfPurpose && (
                            <div style={{ marginBottom: "1rem" }}>
                                <p style={{ fontWeight: "600", color: "#4a5568", fontSize: "0.875rem", marginBottom: "0.5rem" }}>Statement of Purpose</p>
                                <p style={{ background: "#f7f8fa", padding: "1rem", borderRadius: "8px", fontSize: "0.875rem", color: "#2d3748", lineHeight: "1.6" }}>{selected.statementOfPurpose}</p>
                            </div>
                        )}
                        <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginTop: "1.5rem", paddingTop: "1.5rem", borderTop: "1px solid #edf2f7" }}>
                            <label style={{ fontWeight: "600", color: "#4a5568", fontSize: "0.875rem" }}>Update Status:</label>
                            <select value={newStatus} onChange={e => setNewStatus(e.target.value)} style={{ padding: "0.5rem", border: "1px solid #e2e8f0", borderRadius: "6px", flex: 1, fontSize: "0.875rem" }}>
                                {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                            <button onClick={saveStatus} disabled={saving} style={{ padding: "0.6rem 1.25rem", background: "#1e3a5f", color: "white", border: "none", borderRadius: "6px", fontWeight: "600", cursor: "pointer", fontSize: "0.875rem" }}>
                                {saving ? "Saving..." : "Save"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div style={{ background: "white", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.07)", border: "1px solid #edf2f7", overflow: "hidden" }}>
                {loading ? <div style={{ padding: "3rem", textAlign: "center", color: "#718096" }}>Loading...</div> :
                    apps.length === 0 ? <div style={{ padding: "3rem", textAlign: "center", color: "#718096" }}>No applications yet. They'll appear here when users submit the coaching application form.</div> : (
                        <div style={{ overflowX: "auto" }}>
                            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
                                <thead>
                                    <tr style={{ background: "#f7f8fa", borderBottom: "1px solid #edf2f7" }}>
                                        {["Name", "Email", "Target Exam", "State", "Submitted", "Status", "Action"].map(h => (
                                            <th key={h} style={{ padding: "0.9rem 1rem", textAlign: "left", color: "#4a5568", fontWeight: "600", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.5px", whiteSpace: "nowrap" }}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {apps.map((app, idx) => {
                                        const s = STATUS_COLORS[app.status] || { bg: "#e2e8f0", color: "#4a5568" };
                                        return (
                                            <tr key={app.id} style={{ borderBottom: idx !== apps.length - 1 ? "1px solid #edf2f7" : "none" }}>
                                                <td style={{ padding: "0.9rem 1rem", color: "#2d3748", fontWeight: "600" }}>{app.applicantName || app.name || "—"}</td>
                                                <td style={{ padding: "0.9rem 1rem", color: "#718096" }}>{app.email || "—"}</td>
                                                <td style={{ padding: "0.9rem 1rem" }}><span style={{ padding: "2px 10px", borderRadius: "20px", fontSize: "0.78rem", fontWeight: "600", background: "#bee3f8", color: "#2a69ac" }}>{app.targetExam || "—"}</span></td>
                                                <td style={{ padding: "0.9rem 1rem", color: "#718096" }}>{app.state || "—"}</td>
                                                <td style={{ padding: "0.9rem 1rem", color: "#718096", fontSize: "0.8rem" }}>{app.submittedAt ? new Date(app.submittedAt).toLocaleDateString() : "—"}</td>
                                                <td style={{ padding: "0.9rem 1rem" }}><span style={{ padding: "2px 10px", borderRadius: "20px", fontSize: "0.78rem", fontWeight: "600", ...s }}>{app.status || "Submitted"}</span></td>
                                                <td style={{ padding: "0.9rem 1rem" }}>
                                                    <button onClick={() => openDetail(app)} style={{ padding: "0.4rem 0.9rem", background: "#ebf8ff", color: "#2b6cb0", border: "none", borderRadius: "6px", fontSize: "0.8rem", fontWeight: "600", cursor: "pointer" }}>View</button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
            </div>
        </div>
    );
}
