"use client";
import AdminCRUDSection from "../../../components/admin/AdminCRUDSection";

const columns = [
    { key: "id", label: "#" },
    { key: "title", label: "Title", type: "truncate" },
    { key: "category", label: "Category", type: "badge" },
    { key: "publishDate", label: "Date" },
    { key: "author", label: "Author" },
    { key: "isPublished", label: "Published", type: "published" },
];

export default function AdminBlogPage() {
    return (
        <AdminCRUDSection
            title="Blog Posts"
            apiPath="/api/admin/blog"
            columns={columns}
            newHref="/admin/blog/new"
            editHref={(item) => `/admin/blog/${item.id}/edit`}
            displayName={(item) => item.title}
        />
    );
}
