"use client";
import AdminFormPage from "../../../../components/admin/AdminFormPage";

const fields = [
    { key: "name", label: "Topper Name", required: true, placeholder: "e.g. Aditya Srivastava" },
    { key: "rank", label: "Rank", required: true, placeholder: "e.g. AIR 1", halfWidth: true },
    { key: "exam", label: "Exam", type: "select", required: true, halfWidth: true, options: ["UPSC", "MPSC", "BPSC"] },
    { key: "year", label: "Year", required: true, halfWidth: true, placeholder: "e.g. 2024" },
    { key: "optionalSubject", label: "Optional Subject", halfWidth: true, placeholder: "e.g. Sociology" },
    { key: "attempts", label: "Number of Attempts", type: "number", halfWidth: true, placeholder: "e.g. 2" },
    { key: "image", label: "Topper Photo", type: "file", bucket: "topper-photos", accept: "image/*", hint: "Upload topper profile photo (JPG, PNG, WEBP)" },
    { key: "quote", label: "Motivational Quote", placeholder: "e.g. Consistency is the key..." },
    { key: "summary", label: "Short Summary (shown on card)", type: "textarea", rows: 3, required: true, placeholder: "Brief description of their strategy..." },
    { key: "fullStrategy", label: "Full Strategy (HTML)", type: "textarea", rows: 10, placeholder: "<p>Detailed strategy content...</p>", hint: "This appears on the full strategy detail page." },
];

export default function NewTopperPage() {
    return <AdminFormPage title="Topper Strategy" apiPath="/api/admin/toppers" backHref="/admin/toppers" fields={fields} />;
}
