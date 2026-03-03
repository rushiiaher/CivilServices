"use client";
import AdminCRUDSection from "../../../components/admin/AdminCRUDSection";

const columns = [
    { key: "id", label: "#" },
    { key: "title", label: "Title", type: "truncate" },
    { key: "exam", label: "Exam", type: "badge" },
    { key: "subject", label: "Subject" },
    { key: "type", label: "Type", type: "badge" },
    { key: "difficulty", label: "Difficulty", type: "badge" },
    { key: "uploadDate", label: "Uploaded" },
];

export default function AdminStudyMaterialsPage() {
    return (
        <AdminCRUDSection
            title="Study Materials"
            apiPath="/api/admin/study-materials"
            columns={columns}
            newHref="/admin/study-materials/new"
            editHref={(item) => `/admin/study-materials/${item.id}/edit`}
            displayName={(item) => item.title}
        />
    );
}
