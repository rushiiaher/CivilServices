"use client";
import AdminFormPage from "../../../../../components/admin/AdminFormPage";

const fields = [
    { key: "name", label: "Topper Name", required: true },
    { key: "rank", label: "Rank", halfWidth: true },
    { key: "exam", label: "Exam", type: "select", halfWidth: true, options: ["UPSC", "MPSC", "BPSC"] },
    { key: "year", label: "Year", halfWidth: true },
    { key: "optionalSubject", label: "Optional Subject", halfWidth: true },
    { key: "attempts", label: "Number of Attempts", type: "number", halfWidth: true },
    { key: "image", label: "Topper Photo", type: "file", bucket: "topper-photos", accept: "image/*", hint: "Upload topper profile photo (JPG, PNG, WEBP)" },
    { key: "quote", label: "Motivational Quote" },
    { key: "summary", label: "Short Summary", type: "textarea", rows: 3 },
    { key: "fullStrategy", label: "Full Strategy (HTML)", type: "textarea", rows: 10 },
];

export default function EditTopperPage({ params }) {
    return <AdminFormPage title="Topper Strategy" apiPath="/api/admin/toppers" editId={params.id} backHref="/admin/toppers" fields={fields} />;
}
