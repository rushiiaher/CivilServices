import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../lib/supabase';

const TABLE = 'pyq';

export async function GET() {
    const { data, error } = await supabaseAdmin.from(TABLE).select('*').order('id', { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    const mapped = data.map(r => ({ ...r, solutionsAvailable: r.solutions_available, solutionPdfUrl: r.solution_pdf_url, pdfUrl: r.pdf_url }));
    return NextResponse.json(mapped);
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { data, error } = await supabaseAdmin.from(TABLE).insert([{
            title: body.title, subtitle: body.subtitle, exam: body.exam, year: body.year,
            type: body.type, paper: body.paper, pdf_url: body.pdfUrl,
            solutions_available: body.solutionsAvailable || false, solution_pdf_url: body.solutionPdfUrl,
        }]).select().single();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json(data, { status: 201 });
    } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
