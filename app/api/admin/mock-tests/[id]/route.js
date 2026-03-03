import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../../lib/supabase';

const TABLE = 'mock_tests';
const map = r => ({ ...r, totalQuestions: r.total_questions, scheduledDate: r.scheduled_date, isActive: r.is_active, pdfUrl: r.pdf_url });

export async function GET(request, context) {
    const params = await context.params;
    const { data, error } = await supabaseAdmin.from(TABLE).select('*').eq('id', parseInt(params.id)).single();
    if (error) return NextResponse.json({ error: error.message }, { status: 404 });
    return NextResponse.json(map(data));
}

export async function PUT(request, context) {
    try {
        const params = await context.params;
        const body = await request.json();
        const { data, error } = await supabaseAdmin.from(TABLE).update({
            title: body.title, description: body.description, exam: body.exam, subject: body.subject,
            total_questions: body.totalQuestions, duration: body.duration, difficulty: body.difficulty,
            scheduled_date: body.scheduledDate || null, pdf_url: body.pdfUrl, is_active: body.isActive,
            updated_at: new Date().toISOString(),
        }).eq('id', parseInt(params.id)).select().single();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json(map(data));
    } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}

export async function DELETE(request, context) {
    const params = await context.params;
    const { error } = await supabaseAdmin.from(TABLE).delete().eq('id', parseInt(params.id));
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ success: true });
}
