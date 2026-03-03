import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../../lib/supabase';

export async function POST(request) {
    try {
        const formData = await request.formData();
        const file = formData.get('file');
        const bucket = formData.get('bucket');
        const folder = formData.get('folder') || '';

        if (!file || !bucket) {
            return NextResponse.json({ error: 'file and bucket are required' }, { status: 400 });
        }

        // Build unique file path: folder/timestamp-originalname
        const timestamp = Date.now();
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        const filePath = folder ? `${folder}/${timestamp}-${safeName}` : `${timestamp}-${safeName}`;

        // Convert File to ArrayBuffer
        const arrayBuffer = await file.arrayBuffer();
        const buffer = new Uint8Array(arrayBuffer);

        const { error: uploadError } = await supabaseAdmin.storage
            .from(bucket)
            .upload(filePath, buffer, {
                contentType: file.type,
                upsert: false,
            });

        if (uploadError) {
            return NextResponse.json({ error: uploadError.message }, { status: 500 });
        }

        // Get public URL
        const { data: urlData } = supabaseAdmin.storage.from(bucket).getPublicUrl(filePath);

        return NextResponse.json({ url: urlData.publicUrl, path: filePath });
    } catch (e) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}

export async function DELETE(request) {
    try {
        const { bucket, path } = await request.json();
        if (!bucket || !path) return NextResponse.json({ error: 'bucket and path required' }, { status: 400 });

        const { error } = await supabaseAdmin.storage.from(bucket).remove([path]);
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json({ success: true });
    } catch (e) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
