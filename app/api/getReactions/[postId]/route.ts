import { createClient } from "@/utils/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ postId: string }> }) {
  const { postId } =await params;
  const supabase =await createClient();
  const searchParams =await req.nextUrl.searchParams;
  const field = searchParams.get('field') || 'post_id'; // Default to 'post_id' if not provided
  // const user_id = searchParams.get('user_id');
  
  // Perform a single query to get both the count and user reaction status
  const { data, error,count } = await supabase
    .from('reactions')
    .select('*', { count: 'exact' })
    .eq(field as string, postId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Extract the count and check if the user has reacted
  // const count = data?.length ?? 0;
  // const userReaction = data?.find(reaction => reaction.user_id === user_id) ?? null;

  return NextResponse.json({ count, data: data });
}