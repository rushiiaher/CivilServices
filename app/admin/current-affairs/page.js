"use client";
import AdminCRUDSection from "../../../components/admin/AdminCRUDSection";

const columns = [
    { key: "id", label: "#" },
    { key: "title", label: "Title", type: "truncate" },
    { key: "category", label: "Category", type: "badge" },
    { key: "importance", label: "Importance", type: "badge" },
    { key: "publishDate", label: "Date" },
    { key: "examRelevance", label: "Exam", type: "badge" },
    { key: "isPublished", label: "Published", type: "published" },
];

export default function AdminCurrentAffairsPage() {
    return (
        <AdminCRUDSection
            title="Current Affairs"
            apiPath="/api/admin/current-affairs"
            columns={columns}
            newHref="/admin/current-affairs/new"
            editHref={(item) => `/admin/current-affairs/${item.id}/edit`}
            displayName={(item) => item.title}
        />
    );
}
