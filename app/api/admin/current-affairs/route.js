import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../lib/supabase';

const TABLE = 'current_affairs';
const map = r => ({ ...r, publishDate: r.publish_date, examRelevance: r.exam_relevance, isPublished: r.is_published });

export async function GET() {
    const { data, error } = await supabaseAdmin.from(TABLE).select('*').order('id', { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data.map(map));
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { data, error } = await supabaseAdmin.from(TABLE).insert([{
            title: body.title, summary: body.summary, content: body.content,
            category: body.category, importance: body.importance,
            publish_date: body.publishDate || null, exam_relevance: body.examRelevance,
            tags: body.tags, is_published: body.isPublished !== false,
        }]).select().single();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json(map(data), { status: 201 });
    } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
