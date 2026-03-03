import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../lib/supabase';

const TABLE = 'exams';
const map = r => ({
    ...r,
    bannerImage: r.banner_image,
    syllabusHighlights: r.syllabus_highlights,
    examPattern: r.exam_pattern,
    importantDates: r.important_dates,
});

export async function GET() {
    const { data, error } = await supabaseAdmin.from(TABLE).select('*').order('id', { ascending: true });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data.map(map));
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { data, error } = await supabaseAdmin.from(TABLE).insert([{
            slug: body.slug, title: body.title, banner_image: body.bannerImage,
            overview: body.overview, eligibility: body.eligibility || [],
            syllabus_highlights: body.syllabusHighlights || [],
            exam_pattern: body.examPattern || [], important_dates: body.importantDates || [],
        }]).select().single();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json(map(data), { status: 201 });
    } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
