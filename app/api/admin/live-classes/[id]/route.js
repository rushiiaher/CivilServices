import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../../lib/supabase';

const TABLE = 'live_classes';
const map = r => ({ ...r, scheduledDate: r.scheduled_date, scheduledTime: r.scheduled_time, joinLink: r.join_link, recordingUrl: r.recording_url, facultyBio: r.faculty_bio });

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
            title: body.title, description: body.description, subject: body.subject,
            faculty: body.faculty, faculty_bio: body.facultyBio, exam: body.exam,
            scheduled_date: body.scheduledDate || null, scheduled_time: body.scheduledTime,
            duration: body.duration, platform: body.platform, join_link: body.joinLink,
            status: body.status, recording_url: body.recordingUrl, thumbnail: body.thumbnail,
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
