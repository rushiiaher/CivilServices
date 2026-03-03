"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const res = await fetch("/api/admin/auth", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ password }),
            });
            const data = await res.json();
            if (res.ok) {
                router.push("/admin");
                router.refresh();
            } else {
                setError(data.error || "Login failed");
            }
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #1e3a5f 0%, #2c5282 50%, #1e3a5f 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            fontFamily: "'Segoe UI', sans-serif"
        }}>
            <div style={{
                background: "white",
                borderRadius: "16px",
                padding: "3rem",
                width: "100%",
                maxWidth: "420px",
                boxShadow: "0 25px 60px rgba(0,0,0,0.3)"
            }}>
                {/* Logo / Header */}
                <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
                    <div style={{
                        width: "70px", height: "70px",
                        background: "linear-gradient(135deg, #1e3a5f, #2c5282)",
                        borderRadius: "16px",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        margin: "0 auto 1rem"
                    }}>
                        <svg width="36" height="36" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <h1 style={{ color: "#1e3a5f", fontSize: "1.6rem", fontWeight: "700", margin: "0 0 0.25rem" }}>
                        Admin Panel
                    </h1>
                    <p style={{ color: "#718096", fontSize: "0.9rem", margin: 0 }}>
                        Civil Services Hub
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleLogin}>
                    <div style={{ marginBottom: "1.5rem" }}>
                        <label style={{
                            display: "block",
                            color: "#2d3748",
                            fontWeight: "600",
                            fontSize: "0.9rem",
                            marginBottom: "0.5rem"
                        }}>
                            Admin Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter admin password"
                            required
                            style={{
                                width: "100%",
                                padding: "0.85rem 1rem",
                                border: error ? "2px solid #fc8181" : "2px solid #e2e8f0",
                                borderRadius: "8px",
                                fontSize: "1rem",
                                outline: "none",
                                boxSizing: "border-box",
                                transition: "border-color 0.2s",
                                color: "#2d3748"
                            }}
                            onFocus={(e) => { if (!error) e.target.style.borderColor = "#1e3a5f"; }}
                            onBlur={(e) => { if (!error) e.target.style.borderColor = "#e2e8f0"; }}
                        />
                    </div>

                    {error && (
                        <div style={{
                            background: "#fff5f5",
                            border: "1px solid #fc8181",
                            borderRadius: "8px",
                            padding: "0.75rem 1rem",
                            color: "#c53030",
                            fontSize: "0.875rem",
                            marginBottom: "1.5rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem"
                        }}>
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: "100%",
                            padding: "0.9rem",
                            background: loading ? "#a0aec0" : "linear-gradient(135deg, #1e3a5f, #2c5282)",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            fontSize: "1rem",
                            fontWeight: "600",
                            cursor: loading ? "not-allowed" : "pointer",
                            transition: "all 0.2s",
                            letterSpacing: "0.5px"
                        }}
                    >
                        {loading ? "Signing in..." : "Sign In to Admin Panel"}
                    </button>
                </form>

                <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
                    <a href="/" style={{ color: "#718096", fontSize: "0.85rem", textDecoration: "none" }}>
                        ← Back to Website
                    </a>
                </div>
            </div>
        </div>
    );
}
