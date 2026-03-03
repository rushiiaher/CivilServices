"use client";
import AdminFormPage from "../../../../components/admin/AdminFormPage";

const fields = [
    { key: "title", label: "Article Title", required: true, placeholder: "e.g. SC Upholds Electoral Bonds Verdict" },
    { key: "category", label: "Category", type: "select", required: true, halfWidth: true, options: ["Polity", "Economy", "International", "Environment", "Science & Tech", "Social", "Sports", "Defence"] },
    { key: "importance", label: "Importance", type: "select", required: true, halfWidth: true, options: ["High", "Medium", "Low"] },
    { key: "publishDate", label: "Publish Date", type: "date", required: true, halfWidth: true },
    { key: "examRelevance", label: "Exam Relevance", type: "select", halfWidth: true, options: ["All", "UPSC", "MPSC", "BPSC"] },
    { key: "tags", label: "Tags (comma-separated)", placeholder: "polity, supreme court, elections" },
    { key: "summary", label: "Summary (shown on listing)", type: "textarea", rows: 3, required: true, placeholder: "Brief summary of the article..." },
    { key: "content", label: "Full Article Content (HTML)", type: "textarea", rows: 10, placeholder: "<p>Full article content...</p>", hint: "You can write plain HTML for rich formatting." },
    { key: "isPublished", label: "Published", type: "checkbox", checkLabel: "Mark as Published (visible on website)", defaultValue: true },
];

export default function NewCurrentAffairsPage() {
    return <AdminFormPage title="Current Affairs Article" apiPath="/api/admin/current-affairs" backHref="/admin/current-affairs" fields={fields} />;
}
