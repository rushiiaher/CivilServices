"use client";
import AdminCRUDSection from "../../../components/admin/AdminCRUDSection";

const columns = [
    { key: "id", label: "#" },
    { key: "title", label: "Title", type: "truncate" },
    { key: "category", label: "Category", type: "badge" },
    { key: "exam", label: "Exam", type: "badge" },
    { key: "totalQuestions", label: "Questions" },
    { key: "duration", label: "Duration (min)" },
    { key: "difficulty", label: "Difficulty", type: "badge" },
    { key: "isActive", label: "Active", type: "boolean" },
];

export default function AdminMockTestsPage() {
    return (
        <AdminCRUDSection
            title="Mock Tests"
            apiPath="/api/admin/mock-tests"
            columns={columns}
            newHref="/admin/mock-tests/new"
            editHref={(item) => `/admin/mock-tests/${item.id}/edit`}
            displayName={(item) => item.title}
        />
    );
}
