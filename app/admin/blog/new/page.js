"use client";
import AdminFormPage from "../../../../components/admin/AdminFormPage";

const fields = [
    { key: "title", label: "Post Title", required: true, placeholder: "e.g. Indian Polity: Fundamental Rights" },
    { key: "slug", label: "URL Slug", placeholder: "e.g. indian-polity-fundamental-rights", halfWidth: true },
    { key: "category", label: "Category", type: "select", required: true, halfWidth: true, options: ["Indian Polity", "Indian Economy", "Geography", "History", "Environment & Ecology", "Governance", "International Relations", "Internal Security", "Science & Technology", "Social Issues"] },
    { key: "author", label: "Author", placeholder: "e.g. Civil Services Hub", halfWidth: true },
    { key: "publishDate", label: "Publish Date", type: "date", required: true, halfWidth: true },
    { key: "featuredImage", label: "Featured Image", type: "file", bucket: "blog-images", accept: "image/*", hint: "Upload featured image (JPG, PNG, WEBP)" },
    { key: "description", label: "Short Description (shown on listing)", type: "textarea", rows: 3, required: true, placeholder: "A brief summary for the blog card..." },
    { key: "content", label: "Full Content (HTML)", type: "textarea", rows: 10, placeholder: "<p>Your full blog content here...</p>", hint: "You can write plain HTML for rich formatting." },
    { key: "seoTitle", label: "SEO Title", placeholder: "Page title for search engines", halfWidth: true },
    { key: "seoDescription", label: "SEO Description", placeholder: "Meta description for search engines", halfWidth: true },
    { key: "isPublished", label: "Published", type: "checkbox", checkLabel: "Mark as Published (visible on website)", defaultValue: true },
];

export default function NewBlogPage() {
    return <AdminFormPage title="Blog Post" apiPath="/api/admin/blog" backHref="/admin/blog" fields={fields} />;
}
