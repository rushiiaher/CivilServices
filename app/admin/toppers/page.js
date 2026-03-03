"use client";
import AdminCRUDSection from "../../../components/admin/AdminCRUDSection";

const columns = [
    { key: "id", label: "#" },
    { key: "name", label: "Name" },
    { key: "rank", label: "Rank", type: "badge" },
    { key: "exam", label: "Exam", type: "badge" },
    { key: "year", label: "Year" },
    { key: "optionalSubject", label: "Optional" },
];

export default function AdminToppersPage() {
    return (
        <AdminCRUDSection
            title="Toppers Strategy"
            apiPath="/api/admin/toppers"
            columns={columns}
            newHref="/admin/toppers/new"
            editHref={(item) => `/admin/toppers/${item.id}/edit`}
            displayName={(item) => item.name}
        />
    );
}
