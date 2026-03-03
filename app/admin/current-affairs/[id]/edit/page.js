"use client";
import AdminFormPage from "../../../../../components/admin/AdminFormPage";

const fields = [
    { key: "title", label: "Article Title", required: true },
    { key: "category", label: "Category", type: "select", halfWidth: true, options: ["Polity", "Economy", "International", "Environment", "Science & Tech", "Social", "Sports", "Defence"] },
    { key: "importance", label: "Importance", type: "select", halfWidth: true, options: ["High", "Medium", "Low"] },
    { key: "publishDate", label: "Publish Date", type: "date", halfWidth: true },
    { key: "examRelevance", label: "Exam Relevance", type: "select", halfWidth: true, options: ["All", "UPSC", "MPSC", "BPSC"] },
    { key: "tags", label: "Tags" },
    { key: "summary", label: "Summary", type: "textarea", rows: 3 },
    { key: "content", label: "Full Content (HTML)", type: "textarea", rows: 10 },
    { key: "isPublished", label: "Published", type: "checkbox", checkLabel: "Mark as Published" },
];

export default function EditCurrentAffairsPage({ params }) {
    return <AdminFormPage title="Current Affairs Article" apiPath="/api/admin/current-affairs" editId={params.id} backHref="/admin/current-affairs" fields={fields} />;
}
