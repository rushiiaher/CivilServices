"use client";
import AdminFormPage from "../../../../components/admin/AdminFormPage";

const fields = [
    { key: "title", label: "Test Title", required: true, placeholder: "e.g. UPSC Prelims Full Length Mock Test 1" },
    { key: "description", label: "Description", type: "textarea", rows: 3, required: true },
    { key: "category", label: "Category", type: "select", required: true, halfWidth: true, options: ["Daily", "Subject-wise", "Full-Length", "CSAT", "Current Affairs", "NCERT"] },
    { key: "exam", label: "Exam", type: "select", required: true, halfWidth: true, options: ["UPSC", "MPSC", "BPSC", "All"] },
    { key: "totalQuestions", label: "Total Questions", type: "number", required: true, halfWidth: true, placeholder: "e.g. 100" },
    { key: "duration", label: "Duration (minutes)", type: "number", required: true, halfWidth: true, placeholder: "e.g. 120" },
    { key: "difficulty", label: "Difficulty", type: "select", required: true, halfWidth: true, options: ["Easy", "Medium", "Hard"] },
    { key: "scheduledDate", label: "Scheduled Date (for daily tests)", type: "date", halfWidth: true },
    { key: "pdfUrl", label: "Upload Question Paper PDF (optional)", type: "file", bucket: "mock-tests", accept: "application/pdf", hint: "Upload question paper PDF — optional" },
    { key: "isActive", label: "Active", type: "checkbox", checkLabel: "Show this test on the public page", defaultValue: true },
];

export default function NewMockTestPage() {
    return <AdminFormPage title="Mock Test" apiPath="/api/admin/mock-tests" backHref="/admin/mock-tests" fields={fields} />;
}
