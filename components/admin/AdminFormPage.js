"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import FileUploadField from "./FileUploadField";

const inputStyle = {
    width: "100%", padding: "0.75rem 1rem",
    border: "1.5px solid #e2e8f0", borderRadius: "8px",
    fontSize: "0.9rem", color: "#2d3748",
    outline: "none", boxSizing: "border-box",
    transition: "border-color 0.15s", background: "white"
};
const labelStyle = { display: "block", color: "#4a5568", fontWeight: "600", fontSize: "0.875rem", marginBottom: "0.45rem" };
const groupStyle = { marginBottom: "1.25rem" };

export default function AdminFormPage({ title, apiPath, editId, fields, backHref, transformOnSubmit }) {
    const router = useRouter();
    const isEdit = Boolean(editId);
    const [form, setForm] = useState(() => {
        const init = {};
        fields.forEach(f => { init[f.key] = f.defaultValue !== undefined ? f.defaultValue : (f.type === "checkbox" ? false : ""); });
        return init;
    });
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (isEdit) {
            setLoading(true);
            fetch(`${apiPath}/${editId}`)
                .then(r => r.json())
                .then(data => { setForm({ ...form, ...data }); setLoading(false); })
                .catch(() => setLoading(false));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [editId]);

    const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError("");
        const body = transformOnSubmit ? transformOnSubmit(form) : form;
        const url = isEdit ? `${apiPath}/${editId}` : apiPath;
        const method = isEdit ? "PUT" : "POST";
        try {
            const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
            if (res.ok) { router.push(backHref); router.refresh(); }
            else { const d = await res.json(); setError(d.error || "Save failed"); }
        } catch { setError("Network error"); }
        setSaving(false);
    };

    const renderField = (f) => {
        if (f.type === "textarea") return (
            <textarea key={f.key} value={form[f.key] || ""} onChange={e => update(f.key, e.target.value)} placeholder={f.placeholder || ""} rows={f.rows || 4}
                style={{ ...inputStyle, resize: "vertical" }} required={f.required} />
        );
        if (f.type === "select") return (
            <select key={f.key} value={form[f.key] || ""} onChange={e => update(f.key, e.target.value)} style={inputStyle} required={f.required}>
                <option value="">Select {f.label}</option>
                {f.options.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
        );
        if (f.type === "checkbox") return (
            <label key={f.key} style={{ display: "flex", alignItems: "center", gap: "0.6rem", cursor: "pointer" }}>
                <input type="checkbox" checked={Boolean(form[f.key])} onChange={e => update(f.key, e.target.checked)}
                    style={{ width: "18px", height: "18px", accentColor: "#1e3a5f" }} />
                <span style={{ color: "#4a5568", fontSize: "0.9rem" }}>{f.checkLabel || f.label}</span>
            </label>
        );
        if (f.type === "number") return (
            <input key={f.key} type="number" value={form[f.key] || ""} onChange={e => update(f.key, Number(e.target.value))} placeholder={f.placeholder || ""} style={inputStyle} required={f.required} />
        );
        if (f.type === "file") return (
            <FileUploadField
                key={f.key}
                bucket={f.bucket}
                value={form[f.key] || ""}
                onChange={(url) => update(f.key, url)}
                accept={f.accept || "application/pdf,image/*"}
                hint={f.hint}
            />
        );
        return (
            <input key={f.key} type={f.type || "text"} value={form[f.key] || ""} onChange={e => update(f.key, e.target.value)} placeholder={f.placeholder || ""} style={inputStyle} required={f.required} />
        );
    };

    // Group fields into columns if they have `halfWidth: true`
    const rows = [];
    let i = 0;
    while (i < fields.length) {
        if (fields[i].halfWidth && fields[i + 1] && fields[i + 1].halfWidth) {
            rows.push([fields[i], fields[i + 1]]); i += 2;
        } else { rows.push([fields[i]]); i++; }
    }

    return (
        <div style={{ padding: "2.5rem", fontFamily: "'Segoe UI', sans-serif" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
                <a href={backHref} style={{ color: "#718096", textDecoration: "none", fontSize: "0.875rem", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
                    Back
                </a>
                <h1 style={{ fontSize: "1.6rem", fontWeight: "700", color: "#1e3a5f", margin: 0 }}>
                    {isEdit ? `Edit ${title}` : `Add New ${title}`}
                </h1>
            </div>

            {loading ? <div style={{ textAlign: "center", padding: "3rem", color: "#718096" }}>Loading...</div> : (
                <div style={{ background: "white", borderRadius: "12px", padding: "2rem", boxShadow: "0 2px 8px rgba(0,0,0,0.07)", border: "1px solid #edf2f7", maxWidth: "800px" }}>
                    <form onSubmit={handleSubmit}>
                        {rows.map((row, ri) => (
                            <div key={ri} style={{ display: "grid", gridTemplateColumns: row.length === 2 ? "1fr 1fr" : "1fr", gap: "1rem" }}>
                                {row.map(f => (
                                    <div key={f.key} style={groupStyle}>
                                        {f.type !== "checkbox" && f.type !== "file" && <label style={labelStyle}>{f.label}{f.required && <span style={{ color: "#e53e3e" }}> *</span>}</label>}
                                        {renderField(f)}
                                        {f.hint && f.type !== "file" && <p style={{ fontSize: "0.78rem", color: "#718096", marginTop: "0.3rem" }}>{f.hint}</p>}
                                    </div>
                                ))}
                            </div>
                        ))}

                        {error && <div style={{ background: "#fff5f5", border: "1px solid #fc8181", borderRadius: "8px", padding: "0.75rem 1rem", color: "#c53030", marginBottom: "1rem", fontSize: "0.875rem" }}>❌ {error}</div>}

                        <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", paddingTop: "1rem", borderTop: "1px solid #edf2f7" }}>
                            <a href={backHref} style={{ padding: "0.75rem 1.5rem", background: "#f7f8fa", border: "1px solid #e2e8f0", borderRadius: "8px", color: "#4a5568", textDecoration: "none", fontWeight: "600", fontSize: "0.9rem" }}>
                                Cancel
                            </a>
                            <button type="submit" disabled={saving} style={{ padding: "0.75rem 2rem", background: saving ? "#a0aec0" : "#1e3a5f", color: "white", border: "none", borderRadius: "8px", fontWeight: "700", fontSize: "0.9rem", cursor: saving ? "not-allowed" : "pointer" }}>
                                {saving ? "Saving..." : (isEdit ? "Update" : "Save")}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
