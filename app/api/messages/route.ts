import { createClient } from "@/utils/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const conversation_id =searchParams.get('cnv_id');
        const page = parseInt(searchParams.get('page') || '0');
        const pageSize = parseInt(searchParams.get('pageSize') || '4');
        if (!conversation_id) {
            return NextResponse.json({ error: 'Missing conversation_id parameter' }, { status: 400 });
        }

        const supabase =await createClient();

        // Fetch post from Supabase
        const { data, error } = await supabase
            .from('messages')
            .select(`*,message_media(url,media_type,id)`)
            .eq('conversation_id', conversation_id)
            .order('created_at',{ascending:false})
            .range(page * pageSize, (page + 1) * pageSize - 1);

        if (error) {
            return NextResponse.json({ error: 'Sorry, something went wrong!' }, { status: 500 });
        }

        return NextResponse.json({ data });
    } catch (error) {
        // Return error as JSON
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
