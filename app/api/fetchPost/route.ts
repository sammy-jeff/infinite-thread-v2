import { createClient } from "@/utils/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const post_id =searchParams.get('p_id');

        if (!post_id) {
            return NextResponse.json({ error: 'Missing post_id parameter' }, { status: 400 });
        }

        const supabase =await createClient();

        // Fetch post from Supabase
        const { data, error } = await supabase
            .from('posts')
            .select(`*, user_profiles (username, useravatar), media (id, url, media_type)`)
            .eq('id', post_id)
            .single();

        if (error) {
            return NextResponse.json({ error: 'Sorry, something went wrong!' }, { status: 500 });
        }

        return NextResponse.json({ data });
    } catch (error) {
        // Return error as JSON
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
