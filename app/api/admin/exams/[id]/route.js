import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../../lib/supabase';

const TABLE = 'exams';
const map = r => ({
    ...r,
    bannerImage: r.banner_image,
    syllabusHighlights: r.syllabus_highlights,
    examPattern: r.exam_pattern,
    importantDates: r.important_dates,
});

export async function GET(_, { params }) {
    // Support lookup by both numeric id and slug string
    const isSlug = isNaN(Number(params.id));
    const query = supabaseAdmin.from(TABLE).select('*');
    const { data, error } = isSlug
        ? await query.eq('slug', params.id).single()
        : await query.eq('id', params.id).single();
    if (error) return NextResponse.json({ error: error.message }, { status: 404 });
    return NextResponse.json(map(data));
}

export async function PUT(request, { params }) {
    try {
        const body = await request.json();
        const isSlug = isNaN(Number(params.id));
        const { data, error } = await supabaseAdmin.from(TABLE).update({
            title: body.title, banner_image: body.bannerImage, overview: body.overview,
            eligibility: Array.isArray(body.eligibility) ? body.eligibility : (body.eligibility || '').split('\n').filter(Boolean),
            syllabus_highlights: Array.isArray(body.syllabusHighlights) ? body.syllabusHighlights : (body.syllabusHighlights || '').split('\n').filter(Boolean),
            exam_pattern: body.examPattern || [], important_dates: body.importantDates || [],
            updated_at: new Date().toISOString(),
        })
        [isSlug ? 'eq' : 'eq']('slug', isSlug ? params.id : undefined)
            .eq(isSlug ? 'slug' : 'id', params.id)
            .select().single();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json(map(data));
    } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}

export async function DELETE(_, { params }) {
    const { error } = await supabaseAdmin.from(TABLE).delete().eq('id', params.id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ success: true });
}
