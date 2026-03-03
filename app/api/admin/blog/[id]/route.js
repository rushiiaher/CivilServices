import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../../lib/supabase';

const TABLE = 'blog';
const map = data => ({
    ...data,
    featuredImage: data.featured_image,
    publishDate: data.publish_date,
    isPublished: data.is_published,
    seoTitle: data.seo_title,
    seoDescription: data.seo_description,
});

export async function GET(request, context) {
    const params = await context.params;
    const id = parseInt(params.id, 10);
    const { data, error } = await supabaseAdmin.from(TABLE).select('*').eq('id', id).single();
    if (error) return NextResponse.json({ error: error.message, code: error.code, id }, { status: 404 });
    return NextResponse.json(map(data));
}

export async function PUT(request, context) {
    try {
        const params = await context.params;
        const id = parseInt(params.id, 10);
        const body = await request.json();
        const { data, error } = await supabaseAdmin.from(TABLE).update({
            title: body.title, slug: body.slug, description: body.description, content: body.content,
            category: body.category, author: body.author, author_bio: body.authorBio,
            featured_image: body.featuredImage, publish_date: body.publishDate, month: body.month,
            is_published: body.isPublished, seo_title: body.seoTitle, seo_description: body.seoDescription,
            updated_at: new Date().toISOString(),
        }).eq('id', id).select().single();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json(map(data));
    } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}

export async function DELETE(request, context) {
    const params = await context.params;
    const id = parseInt(params.id, 10);
    const { error } = await supabaseAdmin.from(TABLE).delete().eq('id', id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ success: true });
}
