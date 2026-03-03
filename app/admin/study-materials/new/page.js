"use client";
import AdminFormPage from "../../../../components/admin/AdminFormPage";

const fields = [
    { key: "title", label: "Title", required: true, placeholder: "e.g. UPSC Prelims GS Paper I Notes" },
    { key: "exam", label: "Exam", type: "select", required: true, halfWidth: true, options: ["UPSC", "MPSC", "BPSC", "All"] },
    { key: "subject", label: "Subject", required: true, halfWidth: true, placeholder: "e.g. History, Geography, Polity" },
    { key: "chapter", label: "Chapter / Topic", halfWidth: true, placeholder: "e.g. Modern India" },
    { key: "type", label: "Type", type: "select", halfWidth: true, options: ["PDF", "Notes", "Mind Map", "Video", "Other"] },
    { key: "difficulty", label: "Difficulty", type: "select", halfWidth: true, options: ["Easy", "Medium", "Hard"] },
    { key: "pdfUrl", label: "Upload PDF / Resource File", type: "file", bucket: "study-materials", accept: "application/pdf,image/*", hint: "PDF, image, or document up to 50 MB" },
    { key: "fileSize", label: "File Size", halfWidth: true, placeholder: "e.g. 3.5 MB" },
    { key: "uploadDate", label: "Upload Date", type: "date", halfWidth: true },
    { key: "tags", label: "Tags (comma-separated)", halfWidth: true, placeholder: "upsc, polity, notes" },
    { key: "description", label: "Description", type: "textarea", rows: 3, required: true, placeholder: "Describe what this material covers..." },
];

export default function NewStudyMaterialPage() {
    return <AdminFormPage title="Study Material" apiPath="/api/admin/study-materials" backHref="/admin/study-materials" fields={fields} />;
}
