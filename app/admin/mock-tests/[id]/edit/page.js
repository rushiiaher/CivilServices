"use client";
import AdminFormPage from "../../../../../components/admin/AdminFormPage";

const fields = [
    { key: "title", label: "Test Title", required: true },
    { key: "description", label: "Description", type: "textarea", rows: 3 },
    { key: "category", label: "Category", type: "select", halfWidth: true, options: ["Daily", "Subject-wise", "Full-Length", "CSAT", "Current Affairs", "NCERT"] },
    { key: "exam", label: "Exam", type: "select", halfWidth: true, options: ["UPSC", "MPSC", "BPSC", "All"] },
    { key: "totalQuestions", label: "Total Questions", type: "number", halfWidth: true },
    { key: "duration", label: "Duration (minutes)", type: "number", halfWidth: true },
    { key: "difficulty", label: "Difficulty", type: "select", halfWidth: true, options: ["Easy", "Medium", "Hard"] },
    { key: "scheduledDate", label: "Scheduled Date", type: "date", halfWidth: true },
    { key: "pdfUrl", label: "Upload Question Paper PDF (optional)", type: "file", bucket: "mock-tests", accept: "application/pdf", hint: "Upload question paper PDF — optional" },
    { key: "isActive", label: "Active", type: "checkbox", checkLabel: "Show this test on the public page" },
];

export default function EditMockTestPage({ params }) {
    return <AdminFormPage title="Mock Test" apiPath="/api/admin/mock-tests" editId={params.id} backHref="/admin/mock-tests" fields={fields} />;
}
