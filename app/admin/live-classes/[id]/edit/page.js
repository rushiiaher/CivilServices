"use client";
import AdminFormPage from "../../../../../components/admin/AdminFormPage";

const fields = [
    { key: "title", label: "Class Title", required: true },
    { key: "description", label: "Description", type: "textarea", rows: 3 },
    { key: "subject", label: "Subject", halfWidth: true },
    { key: "faculty", label: "Faculty Name", halfWidth: true },
    { key: "facultyBio", label: "Faculty Bio" },
    { key: "exam", label: "Target Exam", type: "select", halfWidth: true, options: ["UPSC", "MPSC", "BPSC", "All"] },
    { key: "platform", label: "Platform", type: "select", halfWidth: true, options: ["YouTube", "Zoom", "Google Meet", "Other"] },
    { key: "scheduledDate", label: "Scheduled Date", type: "date", halfWidth: true },
    { key: "scheduledTime", label: "Scheduled Time", halfWidth: true },
    { key: "duration", label: "Duration (minutes)", type: "number", halfWidth: true },
    { key: "status", label: "Status", type: "select", halfWidth: true, options: ["upcoming", "live", "completed"] },
    { key: "joinLink", label: "Join Link" },
    { key: "recordingUrl", label: "Recording URL" },
    { key: "thumbnail", label: "Thumbnail Image", type: "file", bucket: "live-class-thumbnails", accept: "image/*", hint: "Upload class thumbnail image" },
];

export default function EditLiveClassPage({ params }) {
    return <AdminFormPage title="Live Class" apiPath="/api/admin/live-classes" editId={params.id} backHref="/admin/live-classes" fields={fields} />;
}
