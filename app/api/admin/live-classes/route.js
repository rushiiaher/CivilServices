import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../lib/supabase';

const TABLE = 'live_classes';
const map = r => ({
    ...r, scheduledDate: r.scheduled_date, scheduledTime: r.scheduled_time,
    joinLink: r.join_link, recordingUrl: r.recording_url, facultyBio: r.faculty_bio,
});

export async function GET() {
    const { data, error } = await supabaseAdmin.from(TABLE).select('*').order('scheduled_date', { ascending: true });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data.map(map));
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { data, error } = await supabaseAdmin.from(TABLE).insert([{
            title: body.title, description: body.description, subject: body.subject,
            faculty: body.faculty, faculty_bio: body.facultyBio, exam: body.exam,
            scheduled_date: body.scheduledDate || null, scheduled_time: body.scheduledTime,
            duration: body.duration || 60, platform: body.platform,
            join_link: body.joinLink, status: body.status || 'upcoming',
            recording_url: body.recordingUrl, thumbnail: body.thumbnail,
        }]).select().single();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json(map(data), { status: 201 });
    } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
