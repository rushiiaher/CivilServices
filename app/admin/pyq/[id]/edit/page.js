"use client";
import AdminFormPage from "../../../../../components/admin/AdminFormPage";

const fields = [
    { key: "title", label: "Title", required: true, placeholder: "e.g. UPSC Prelims 2024" },
    { key: "subtitle", label: "Subtitle", halfWidth: true },
    { key: "paper", label: "Paper", halfWidth: true },
    { key: "exam", label: "Exam", type: "select", required: true, halfWidth: true, options: ["UPSC", "MPSC", "BPSC"] },
    { key: "year", label: "Year", halfWidth: true },
    { key: "type", label: "Type", type: "select", halfWidth: true, options: ["Prelims", "Mains"] },
    { key: "pdfUrl", label: "Upload Question Paper PDF", type: "file", bucket: "pyq-papers", accept: "application/pdf", hint: "Upload the question paper PDF (max 50 MB)" },
    { key: "solutionPdfUrl", label: "Upload Solution PDF", type: "file", bucket: "pyq-solutions", accept: "application/pdf", hint: "Upload solution PDF (optional)" },
    { key: "solutionsAvailable", label: "Solutions Available", type: "checkbox", checkLabel: "Solutions are available" },
];

export default function EditPYQPage({ params }) {
    return <AdminFormPage title="PYQ Paper" apiPath="/api/admin/pyq" editId={params.id} backHref="/admin/pyq" fields={fields} />;
}
