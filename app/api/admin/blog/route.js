import { NextResponse } from 'next/server';
import { supabaseAdmin } from '../../../../lib/supabase';

const TABLE = 'blog';

export async function GET() {
    const { data, error } = await supabaseAdmin.from(TABLE).select('*').order('id', { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    // Map snake_case DB columns → camelCase for frontend compatibility
    const mapped = data.map(row => ({
        ...row,
        featuredImage: row.featured_image,
        publishDate: row.publish_date,
        isPublished: row.is_published,
        seoTitle: row.seo_title,
        seoDescription: row.seo_description,
        authorBio: row.author_bio,
    }));
    return NextResponse.json(mapped);
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { data, error } = await supabaseAdmin.from(TABLE).insert([{
            title: body.title,
            slug: body.slug,
            description: body.description,
            content: body.content,
            category: body.category,
            author: body.author,
            author_bio: body.authorBio,
            featured_image: body.featuredImage,
            publish_date: body.publishDate,
            month: body.month,
            is_published: body.isPublished !== false,
            seo_title: body.seoTitle,
            seo_description: body.seoDescription,
        }]).select().single();
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json(data, { status: 201 });
    } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}
