"use client";
import AdminFormPage from "../../../../components/admin/AdminFormPage";

const fields = [
    { key: "title", label: "Title", required: true, placeholder: "e.g. UPSC Prelims 2024" },
    { key: "subtitle", label: "Subtitle", placeholder: "e.g. General Studies Paper I", halfWidth: true },
    { key: "paper", label: "Paper", placeholder: "e.g. GS Paper I", halfWidth: true },
    { key: "exam", label: "Exam", type: "select", required: true, halfWidth: true, options: ["UPSC", "MPSC", "BPSC"] },
    { key: "year", label: "Year", required: true, halfWidth: true, placeholder: "e.g. 2024" },
    { key: "type", label: "Type", type: "select", required: true, halfWidth: true, options: ["Prelims", "Mains"] },
    { key: "pdfUrl", label: "Upload Question Paper PDF", type: "file", bucket: "pyq-papers", accept: "application/pdf", hint: "Upload the question paper PDF (max 50 MB)" },
    { key: "solutionPdfUrl", label: "Upload Solution PDF", type: "file", bucket: "pyq-solutions", accept: "application/pdf", hint: "Upload solution PDF (optional)" },
    { key: "solutionsAvailable", label: "Solutions Available", type: "checkbox", checkLabel: "Solutions are available for this paper", defaultValue: false },
];

export default function NewPYQPage() {
    return <AdminFormPage title="PYQ Paper" apiPath="/api/admin/pyq" backHref="/admin/pyq" fields={fields} />;
}
