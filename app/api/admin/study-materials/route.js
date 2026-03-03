import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../lib/supabase';

const TABLE = 'study_materials';
const map = r => ({ ...r, pdfUrl: r.pdf_url, fileSize: r.file_size, uploadDate: r.upload_date });

export async function GET() {
    const { data, error } = await supabaseAdmin.from(TABLE).select('*').order('id', { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data.map(map));
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { data, error } = await supabaseAdmin.from(TABLE).insert([{
            title: body.title, description: body.description, exam: body.exam, subject: body.subject,
            chapter: body.chapter, type: body.type, pdf_url: body.pdfUrl, file_size: body.fileSize,
            upload_date: body.uploadDate || null, tags: body.tags, difficulty: body.difficulty,
        }]).select().single();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json(map(data), { status: 201 });
    } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
