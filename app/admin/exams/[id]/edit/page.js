"use client";
import AdminFormPage from "../../../../../components/admin/AdminFormPage";

const fields = [
    { key: "title", label: "Page Title", required: true },
    { key: "bannerImage", label: "Banner Image", type: "file", bucket: "exam-banners", accept: "image/*", hint: "Upload exam page banner image" },
    { key: "overview", label: "Overview / Introduction", type: "textarea", rows: 5, required: true },
    { key: "eligibility", label: "Eligibility (one point per line)", type: "textarea", rows: 5, hint: "Enter each eligibility criterion on a new line. It will be displayed as a list.", placeholder: "Indian Citizen\nAge: 21-32 years\nBachelor's degree required" },
    { key: "syllabusHighlights", label: "Syllabus Highlights (one per line)", type: "textarea", rows: 5, placeholder: "History of India\nIndian Geography\nIndian Polity", hint: "Enter each syllabus point on a new line." },
];

function transformOnSubmit(form) {
    return {
        ...form,
        eligibility: typeof form.eligibility === "string" ? form.eligibility.split("\n").filter(Boolean) : form.eligibility,
        syllabusHighlights: typeof form.syllabusHighlights === "string" ? form.syllabusHighlights.split("\n").filter(Boolean) : form.syllabusHighlights,
    };
}

function transformForEdit(data) {
    return {
        ...data,
        eligibility: Array.isArray(data.eligibility) ? data.eligibility.join("\n") : data.eligibility,
        syllabusHighlights: Array.isArray(data.syllabusHighlights) ? data.syllabusHighlights.join("\n") : data.syllabusHighlights,
    };
}

export default function EditExamPage({ params }) {
    return <AdminFormPage title="Exam Page" apiPath="/api/admin/exams" editId={params.id} backHref="/admin/exams" fields={fields} transformOnSubmit={transformOnSubmit} />;
}
