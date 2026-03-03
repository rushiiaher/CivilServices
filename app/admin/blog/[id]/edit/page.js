"use client";
import AdminFormPage from "../../../../../components/admin/AdminFormPage";

const fields = [
    { key: "title", label: "Post Title", required: true, placeholder: "e.g. Indian Polity: Fundamental Rights" },
    { key: "slug", label: "URL Slug", placeholder: "e.g. indian-polity-fundamental-rights", halfWidth: true },
    { key: "category", label: "Category", type: "select", required: true, halfWidth: true, options: ["Indian Polity", "Indian Economy", "Geography", "History", "Environment & Ecology", "Governance", "International Relations", "Internal Security", "Science & Technology", "Social Issues"] },
    { key: "author", label: "Author", placeholder: "e.g. Civil Services Hub", halfWidth: true },
    { key: "publishDate", label: "Publish Date", type: "date", halfWidth: true },
    { key: "featuredImage", label: "Featured Image", type: "file", bucket: "blog-images", accept: "image/*", hint: "Upload featured image (JPG, PNG, WEBP)" },
    { key: "description", label: "Short Description", type: "textarea", rows: 3 },
    { key: "content", label: "Full Content (HTML)", type: "textarea", rows: 10, hint: "You can write plain HTML for rich formatting." },
    { key: "seoTitle", label: "SEO Title", halfWidth: true },
    { key: "seoDescription", label: "SEO Description", halfWidth: true },
    { key: "isPublished", label: "Published", type: "checkbox", checkLabel: "Mark as Published (visible on website)" },
];

export default function EditBlogPage({ params }) {
    return <AdminFormPage title="Blog Post" apiPath="/api/admin/blog" editId={params.id} backHref="/admin/blog" fields={fields} />;
}
