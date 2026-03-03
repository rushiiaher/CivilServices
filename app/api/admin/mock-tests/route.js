import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../lib/supabase';

const TABLE = 'mock_tests';
const map = r => ({ ...r, totalQuestions: r.total_questions, scheduledDate: r.scheduled_date, isActive: r.is_active, pdfUrl: r.pdf_url });

export async function GET() {
    const { data, error } = await supabaseAdmin.from(TABLE).select('*').order('id', { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data.map(map));
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { data, error } = await supabaseAdmin.from(TABLE).insert([{
            title: body.title, description: body.description, category: body.category, exam: body.exam,
            total_questions: body.totalQuestions || 0, duration: body.duration || 60,
            difficulty: body.difficulty, scheduled_date: body.scheduledDate || null,
            is_active: body.isActive !== false, pdf_url: body.pdfUrl,
        }]).select().single();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json(map(data), { status: 201 });
    } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
