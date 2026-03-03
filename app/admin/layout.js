"use client";
import { usePathname } from "next/navigation";
import AdminSidebar from "../../components/admin/AdminSidebar";

export default function AdminLayout({ children }) {
    const pathname = usePathname();
    const isLoginPage = pathname === "/admin/login";

    // Login page gets no sidebar — full screen standalone
    if (isLoginPage) {
        return <>{children}</>;
    }

    return (
        <div style={{ display: "flex", minHeight: "100vh", background: "#f7f8fa", fontFamily: "'Segoe UI', sans-serif" }}>
            <AdminSidebar />
            <main style={{
                flex: 1,
                marginLeft: "260px",
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column"
            }}>
                {children}
            </main>
        </div>
    );
}
