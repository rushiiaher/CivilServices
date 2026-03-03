"use client";
import AdminFormPage from "../../../../../components/admin/AdminFormPage";

const fields = [
    { key: "title", label: "Title", required: true },
    { key: "exam", label: "Exam", type: "select", required: true, halfWidth: true, options: ["UPSC", "MPSC", "BPSC", "All"] },
    { key: "subject", label: "Subject", halfWidth: true },
    { key: "chapter", label: "Chapter", halfWidth: true },
    { key: "type", label: "Type", type: "select", halfWidth: true, options: ["PDF", "Notes", "Mind Map", "Video", "Other"] },
    { key: "difficulty", label: "Difficulty", type: "select", halfWidth: true, options: ["Easy", "Medium", "Hard"] },
    { key: "pdfUrl", label: "Upload PDF / Resource File", type: "file", bucket: "study-materials", accept: "application/pdf,image/*", hint: "PDF, image, or document up to 50 MB" },
    { key: "fileSize", label: "File Size", halfWidth: true },
    { key: "uploadDate", label: "Upload Date", type: "date", halfWidth: true },
    { key: "tags", label: "Tags (comma-separated)", halfWidth: true },
    { key: "description", label: "Description", type: "textarea", rows: 3 },
];

export default function EditStudyMaterialPage({ params }) {
    return <AdminFormPage title="Study Material" apiPath="/api/admin/study-materials" editId={params.id} backHref="/admin/study-materials" fields={fields} />;
}
