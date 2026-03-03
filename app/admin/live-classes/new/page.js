"use client";
import AdminFormPage from "../../../../components/admin/AdminFormPage";

const fields = [
    { key: "title", label: "Class Title", required: true, placeholder: "e.g. UPSC Prelims Strategy - Complete Overview" },
    { key: "description", label: "Description", type: "textarea", rows: 3, required: true },
    { key: "subject", label: "Subject", required: true, halfWidth: true, placeholder: "e.g. General Studies" },
    { key: "faculty", label: "Faculty Name", required: true, halfWidth: true, placeholder: "e.g. Dr. Ramesh Kumar" },
    { key: "facultyBio", label: "Faculty Bio", placeholder: "Short bio of the faculty..." },
    { key: "exam", label: "Target Exam", type: "select", required: true, halfWidth: true, options: ["UPSC", "MPSC", "BPSC", "All"] },
    { key: "platform", label: "Platform", type: "select", required: true, halfWidth: true, options: ["YouTube", "Zoom", "Google Meet", "Other"] },
    { key: "scheduledDate", label: "Scheduled Date", type: "date", required: true, halfWidth: true },
    { key: "scheduledTime", label: "Scheduled Time", required: true, halfWidth: true, placeholder: "e.g. 06:00 PM" },
    { key: "duration", label: "Duration (minutes)", type: "number", halfWidth: true, placeholder: "e.g. 90" },
    { key: "status", label: "Status", type: "select", halfWidth: true, options: ["upcoming", "live", "completed"] },
    { key: "joinLink", label: "Join Link / URL", placeholder: "https://youtube.com/live/..." },
    { key: "recordingUrl", label: "Recording URL (after class)", placeholder: "https://youtube.com/watch?v=..." },
    { key: "thumbnail", label: "Thumbnail Image", type: "file", bucket: "live-class-thumbnails", accept: "image/*", hint: "Upload class thumbnail image" },
];

export default function NewLiveClassPage() {
    return <AdminFormPage title="Live Class" apiPath="/api/admin/live-classes" backHref="/admin/live-classes" fields={fields} />;
}
