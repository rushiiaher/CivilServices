import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../../lib/supabase';

const TABLE = 'applications';
const map = r => ({ ...r, applicantName: r.applicant_name, submittedAt: r.submitted_at, targetExam: r.target_exam, optionalSubject: r.optional_subject, annualFamilyIncome: r.annual_family_income, statementOfPurpose: r.statement_of_purpose, yearOfPassing: r.year_of_passing, reviewNotes: r.review_notes });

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
            status: body.status,
            review_notes: body.reviewNotes,
            updated_at: new Date().toISOString(),
        }).eq('id', parseInt(params.id)).select().single();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json(map(data));
    } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
