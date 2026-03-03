"use client";
import AdminCRUDSection from "../../../components/admin/AdminCRUDSection";

const columns = [
    { key: "slug", label: "Slug", type: "badge" },
    { key: "title", label: "Title", type: "truncate" },
];

export default function AdminExamsPage() {
    return (
        <AdminCRUDSection
            title="Exam Pages (UPSC / MPSC / BPSC)"
            apiPath="/api/admin/exams"
            columns={columns}
            newHref={null}
            editHref={(item) => `/admin/exams/${item.slug}/edit`}
            displayName={(item) => item.title}
        />
    );
}
