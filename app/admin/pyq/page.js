"use client";
import AdminCRUDSection from "../../../components/admin/AdminCRUDSection";

const columns = [
    { key: "id", label: "#" },
    { key: "title", label: "Title", type: "truncate" },
    { key: "exam", label: "Exam", type: "badge" },
    { key: "year", label: "Year" },
    { key: "type", label: "Type", type: "badge" },
    { key: "paper", label: "Paper" },
    { key: "solutionsAvailable", label: "Solutions", type: "boolean" },
];

export default function AdminPYQPage() {
    return (
        <AdminCRUDSection
            title="Previous Year Questions (PYQ)"
            apiPath="/api/admin/pyq"
            columns={columns}
            newHref="/admin/pyq/new"
            editHref={(item) => `/admin/pyq/${item.id}/edit`}
            displayName={(item) => item.title}
        />
    );
}
