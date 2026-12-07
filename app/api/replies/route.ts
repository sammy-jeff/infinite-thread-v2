import { createClient } from "@/utils/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const supabase = await createClient();
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '0');
    const pageSize = parseInt(searchParams.get('pageSize') || '4');
    const comment_id = searchParams.get('c_id');

    const { data, error, status } = await supabase
        .from('replies')
        .select(`
            *,
            reply_author:user_profiles!fk_reply_user(username, useravatar),
            parent_author:user_profiles!fk_replying_to_user(username),
            reply_media (id, url, media_type)
        `)
        .eq('comment_id', comment_id)
        .order('created_at', { ascending: false })
        .range(page * pageSize, (page + 1) * pageSize - 1);

    if (error) {
        return NextResponse.json({ error: error.message }, { status });
    }
    return NextResponse.json({ data }, { status });
}
