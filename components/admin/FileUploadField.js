"use client";
import { useState, useRef } from "react";

const isPdf = (url) => url && url.toLowerCase().includes('.pdf');
const isImage = (url) => url && /\.(jpg|jpeg|png|webp|avif|gif|svg)$/i.test(url);

export default function FileUploadField({ bucket, value, onChange, label, accept = "application/pdf,image/*", hint }) {
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");
    const [dragOver, setDragOver] = useState(false);
    const inputRef = useRef(null);

    const uploadFile = async (file) => {
        if (!file) return;
        setUploading(true);
        setError("");
        try {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("bucket", bucket);
            const res = await fetch("/api/admin/storage/upload", { method: "POST", body: formData });
            const data = await res.json();
            if (!res.ok) { setError(data.error || "Upload failed"); return; }
            onChange(data.url);
        } catch (e) { setError("Upload failed: " + e.message); }
        finally { setUploading(false); }
    };

    const handleFileChange = (e) => uploadFile(e.target.files[0]);
    const handleDrop = (e) => { e.preventDefault(); setDragOver(false); uploadFile(e.dataTransfer.files[0]); };
    const handleRemove = () => { onChange(""); if (inputRef.current) inputRef.current.value = ""; };

    return (
        <div style={{ fontFamily: "'Segoe UI', sans-serif" }}>
            {label && <label style={{ display: "block", color: "#4a5568", fontWeight: "600", fontSize: "0.875rem", marginBottom: "0.45rem" }}>{label}</label>}

            {/* Drop zone */}
            <div
                onDrop={handleDrop}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onClick={() => !value && inputRef.current?.click()}
                style={{
                    border: `2px dashed ${dragOver ? "#1e3a5f" : error ? "#fc8181" : value ? "#68d391" : "#cbd5e0"}`,
                    borderRadius: "10px",
                    padding: "1.25rem",
                    background: dragOver ? "#ebf8ff" : value ? "#f0fff4" : "#f7f8fa",
                    cursor: value ? "default" : "pointer",
                    transition: "all 0.15s",
                    minHeight: "100px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    position: "relative",
                }}
            >
                {uploading ? (
                    <div style={{ textAlign: "center" }}>
                        <div style={{ width: "32px", height: "32px", border: "3px solid #bee3f8", borderTopColor: "#1e3a5f", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 0.5rem" }} />
                        <p style={{ color: "#4a5568", fontSize: "0.875rem", margin: 0 }}>Uploading...</p>
                    </div>
                ) : value ? (
                    <div style={{ width: "100%", textAlign: "center" }}>
                        {/* Preview */}
                        {isImage(value) && (
                            <img src={value} alt="Preview" style={{ maxHeight: "120px", maxWidth: "100%", borderRadius: "6px", marginBottom: "0.5rem", objectFit: "cover" }} />
                        )}
                        {isPdf(value) && (
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="1.5">
                                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" />
                                    <line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
                                </svg>
                                <span style={{ fontSize: "0.8rem", color: "#4a5568" }}>PDF Uploaded</span>
                            </div>
                        )}
                        {/* URL display */}
                        <a href={value} target="_blank" rel="noreferrer" style={{ fontSize: "0.75rem", color: "#2b6cb0", wordBreak: "break-all", display: "block", marginBottom: "0.75rem" }}>
                            {value.length > 60 ? value.substring(0, 60) + "…" : value}
                        </a>
                        <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center" }}>
                            <button type="button" onClick={() => inputRef.current?.click()}
                                style={{ padding: "0.35rem 0.85rem", background: "#ebf8ff", color: "#2b6cb0", border: "1px solid #bee3f8", borderRadius: "6px", fontSize: "0.8rem", fontWeight: "600", cursor: "pointer" }}>
                                Replace
                            </button>
                            <button type="button" onClick={handleRemove}
                                style={{ padding: "0.35rem 0.85rem", background: "#fff5f5", color: "#c53030", border: "1px solid #fed7d7", borderRadius: "6px", fontSize: "0.8rem", fontWeight: "600", cursor: "pointer" }}>
                                Remove
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        <svg width="36" height="36" fill="none" stroke="#a0aec0" viewBox="0 0 24 24" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <p style={{ color: "#4a5568", fontSize: "0.875rem", margin: 0, textAlign: "center" }}>
                            <strong>Click to upload</strong> or drag & drop
                        </p>
                        <p style={{ color: "#a0aec0", fontSize: "0.75rem", margin: 0 }}>{hint || "PDF, JPG, PNG, WEBP — max 50 MB"}</p>
                    </>
                )}
            </div>

            {/* Also allow pasting a URL directly */}
            <input
                type="url"
                value={value || ""}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Or paste a URL directly..."
                style={{ marginTop: "0.5rem", width: "100%", padding: "0.5rem 0.75rem", border: "1.5px solid #e2e8f0", borderRadius: "6px", fontSize: "0.82rem", color: "#718096", boxSizing: "border-box", outline: "none" }}
            />

            <input ref={inputRef} type="file" accept={accept} onChange={handleFileChange} style={{ display: "none" }} />

            {error && <p style={{ color: "#c53030", fontSize: "0.8rem", marginTop: "0.35rem" }}>❌ {error}</p>}

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
}
