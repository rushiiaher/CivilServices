import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../../lib/supabase';

// All buckets to create — public read access so uploaded files are accessible on the website
const BUCKETS = [
    { id: 'pyq-papers', public: true },
    { id: 'pyq-solutions', public: true },
    { id: 'study-materials', public: true },
    { id: 'mock-tests', public: true },
    { id: 'blog-images', public: true },
    { id: 'topper-photos', public: true },
    { id: 'live-class-thumbnails', public: true },
    { id: 'exam-banners', public: true },
];

export async function POST() {
    const results = [];

    for (const bucket of BUCKETS) {
        // Check if it already exists
        const { data: existing } = await supabaseAdmin.storage.getBucket(bucket.id);
        if (existing) {
            results.push({ bucket: bucket.id, status: 'already exists' });
            continue;
        }

        const { error } = await supabaseAdmin.storage.createBucket(bucket.id, {
            public: bucket.public,
            fileSizeLimit: 52428800, // 50 MB
            allowedMimeTypes: [
                'application/pdf',
                'image/jpeg', 'image/png', 'image/webp', 'image/avif',
                'application/msword',
                'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            ],
        });

        results.push({ bucket: bucket.id, status: error ? `error: ${error.message}` : 'created' });
    }

    return NextResponse.json({ results });
}

export async function GET() {
    const { data, error } = await supabaseAdmin.storage.listBuckets();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ buckets: data.map(b => ({ id: b.id, public: b.public })) });
}
