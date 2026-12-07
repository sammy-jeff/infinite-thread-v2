import { createClient } from '@/utils/supabase/server';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const supabase = await createClient();
  const mainUserId = searchParams.get('userId');
  const page = parseInt(searchParams.get('page') || '0');
  const pageSize = parseInt(searchParams.get('pageSize') || '4');

  if (!mainUserId) {
    return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('conversations')
    .select(`
      id,
      user_one_id,
      user_two_id,
      last_message,
      updated_at,
      user_one:user_profiles!fk_user_one(username, useravatar),
      user_two:user_profiles!fk_user_two(username, useravatar)
    `)
    .or(`user_one_id.eq.${mainUserId},user_two_id.eq.${mainUserId}`)
    .order('updated_at',{ascending:false})
    .range(page * pageSize, (page + 1) * pageSize - 1);

  if (error) {
    console.error('Error fetching conversations:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Directly return the fetched data
  return NextResponse.json({
    conversations: data,
    page,
    pageSize,
  });
}



// import { createClient } from '@/utils/supabase/server';
// import { NextResponse } from 'next/server';

// export async function GET(req: Request) {
//   const { searchParams } = new URL(req.url);
//   const supabase = await createClient();
//   const mainUserId = searchParams.get('userId');
//   const page = parseInt(searchParams.get('page') || '0');
//   const pageSize = parseInt(searchParams.get('pageSize') || '4');

//   if (!mainUserId) {
//     return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
//   }

//   const { data, error } = await supabase
//     .from('conversations')
//     .select(`
//       id,
//       user_one_id,
//       user_two_id,
//       messages:messages(content, created_at),
//       user_one:user_profiles!fk_user_one(username, useravatar),
//       user_two:user_profiles!fk_user_two(username, useravatar)
//     `)
//     .or(`user_one_id.eq.${mainUserId},user_two_id.eq.${mainUserId}`)
//     .range(page * pageSize, (page + 1) * pageSize - 1);

//   if (error) {
//     console.error('Error fetching conversations:', error);
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }

//   // Transform data to include correct user information and ensure messages are sorted
//   const transformedData = data.map((conversation:any) => {
//     // Sort messages by created_at descending
//     const sortedMessages = conversation.messages.sort(
//       (a:any, b:any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
//     );

//     const isUserOne = conversation.user_one_id === mainUserId;

//     return {
//       conversationId: conversation.id,
//       user_one_id: conversation.user_one_id,
//       user_two_id: conversation.user_two_id,
//       avatar: isUserOne
//         ? conversation.user_two?.useravatar
//         : conversation.user_one.useravatar,
//       username: isUserOne
//         ? conversation.user_two?.username
//         : conversation.user_one?.username,
//       lastMessage: sortedMessages[0]?.content || '', // Fetch the last message
//       lastMessageTime: sortedMessages[0]?.created_at || '', // Fetch the timestamp of the last message
//     };
//   });

//   return NextResponse.json({
//     conversations: transformedData,
//     page,
//     pageSize,
//   });
// }
