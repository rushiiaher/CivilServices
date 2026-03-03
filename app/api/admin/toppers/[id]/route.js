import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../../lib/supabase';

const TABLE = 'toppers';
const map = r => ({ ...r, fullStrategy: r.full_strategy, optionalSubject: r.optional_subject });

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
            name: body.name, rank: body.rank, exam: body.exam, year: body.year,
            image: body.image, summary: body.summary, full_strategy: body.fullStrategy,
            optional_subject: body.optionalSubject, attempts: body.attempts, quote: body.quote,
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
