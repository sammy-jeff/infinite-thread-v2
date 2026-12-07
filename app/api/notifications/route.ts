import { createClient } from "@/utils/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const supabase =await createClient();
    try {
        const user_id = await supabase?.auth.getUser()
        const searchParams = request.nextUrl.searchParams;
        const page = parseInt(searchParams.get('page') || '0');
        const pageSize = parseInt(searchParams.get('pageSize') || '4');
        if (!user_id) {
            return NextResponse.json({ error: 'User not authenticated' }, { status: 400 });
        }

        

        // Fetch post from Supabase
        const { data, error } = await supabase
            .from('notifications')
            .select(`*`)
            .eq('user_id', user_id?.data?.user?.id)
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
