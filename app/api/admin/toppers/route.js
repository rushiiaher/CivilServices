import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../lib/supabase';

const TABLE = 'toppers';
const map = r => ({ ...r, fullStrategy: r.full_strategy, optionalSubject: r.optional_subject });

export async function GET() {
    const { data, error } = await supabaseAdmin.from(TABLE).select('*').order('id', { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data.map(map));
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { data, error } = await supabaseAdmin.from(TABLE).insert([{
            name: body.name, rank: body.rank, exam: body.exam, year: body.year,
            image: body.image, summary: body.summary, full_strategy: body.fullStrategy,
            optional_subject: body.optionalSubject, attempts: body.attempts || 1, quote: body.quote,
        }]).select().single();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json(map(data), { status: 201 });
    } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
