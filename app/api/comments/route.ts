import { createClient } from "@/utils/supabase/server";
import { error } from "console";
import { NextRequest, NextResponse } from "next/server";


export async function GET(request:NextRequest) {
    const supabase = await createClient();
    const {searchParams } = new URL(request.url);
    const searchParameter = await searchParams
    const page = parseInt(searchParameter.get('page') || '0');
    const pageSize = parseInt(searchParameter.get('pageSize') || '4');
    const post_id = searchParams.get('p_id')
    const {data,error,status,count} = await supabase.from('comments')
    .select(`*,
            user_profiles (username, useravatar),
            comment_media (id, url, media_type)
        `,{count:'estimated'})
        .eq('post_id',post_id)
        .order('created_at', { ascending: false })
        .range(page * pageSize, (page + 1) * pageSize - 1);

    if (error) {
        return NextResponse.json({error:error?.message},{status})
    }
    return NextResponse.json({data,count},{status})
}