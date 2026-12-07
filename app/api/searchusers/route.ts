// app/api/searchUsers/route.js

import { createClient } from "@/utils/supabase/server";
import { NextRequest } from "next/server";





export async function GET(request:NextRequest) {
    const supabase =await createClient()
    const { searchParams } = new URL(request.url);
    const query =await searchParams.get('query');

    if (!query) {
        return new Response(JSON.stringify({ error: 'Query parameter is required' }), { status: 400 });
    }

    const { data, error } = await supabase
        .from('user_profiles')
        .select('username,useravatar,id,bio')
        .or(`username.ilike.%${query}%,email.ilike.%${query}%,bio.ilike.%${query}%`)
        .limit(15)

    if (error) {
        return new Response(JSON.stringify({ error: error.message }), { status: 500 });
    }

    return new Response(JSON.stringify(data), { status: 200 });
}