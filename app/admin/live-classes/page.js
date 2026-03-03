"use client";
import AdminCRUDSection from "../../../components/admin/AdminCRUDSection";

const columns = [
    { key: "id", label: "#" },
    { key: "title", label: "Title", type: "truncate" },
    { key: "faculty", label: "Faculty" },
    { key: "exam", label: "Exam", type: "badge" },
    { key: "scheduledDate", label: "Date" },
    { key: "scheduledTime", label: "Time" },
    { key: "platform", label: "Platform", type: "badge" },
    { key: "status", label: "Status", type: "status" },
];

export default function AdminLiveClassesPage() {
    return (
        <AdminCRUDSection
            title="Live Classes"
            apiPath="/api/admin/live-classes"
            columns={columns}
            newHref="/admin/live-classes/new"
            editHref={(item) => `/admin/live-classes/${item.id}/edit`}
            displayName={(item) => item.title}
        />
    );
}
