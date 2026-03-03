import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../lib/supabase';

const TABLE = 'applications';
const map = r => ({
    ...r,
    applicantName: r.applicant_name,
    submittedAt: r.submitted_at,
    targetExam: r.target_exam,
    optionalSubject: r.optional_subject,
    annualFamilyIncome: r.annual_family_income,
    statementOfPurpose: r.statement_of_purpose,
    yearOfPassing: r.year_of_passing,
    reviewNotes: r.review_notes,
});

export async function GET() {
    const { data, error } = await supabaseAdmin.from(TABLE).select('*').order('submitted_at', { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data.map(map));
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { data, error } = await supabaseAdmin.from(TABLE).insert([{
            applicant_name: body.applicantName || body.name,
            email: body.email, phone: body.phone, dob: body.dob, gender: body.gender,
            category: body.category, qualification: body.qualification, stream: body.stream,
            year_of_passing: body.yearOfPassing, address: body.address,
            district: body.district, state: body.state, target_exam: body.targetExam,
            optional_subject: body.optionalSubject, medium: body.medium,
            annual_family_income: body.annualFamilyIncome,
            statement_of_purpose: body.statementOfPurpose, status: 'Submitted',
        }]).select().single();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json(map(data), { status: 201 });
    } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
