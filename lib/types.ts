export interface Media {
    id: string;
    url?: string;
    media_type?: string;
  }
  
export  interface UserProfile {
    username: string;
    useravatar: string;
  }
export interface UserObject {
  username:string;
  useravatar:string;
  bio:string;
  id:string
}
  
export  interface Post {
    content: string;
    created_at: string;
    id: string;
    media: Media[];
    updated_at: string;
    user_id: string;
    user_profiles: UserProfile;
  }

export interface Comment{
    content?: string;
    created_at?: string;
    id?: string;
    comment_media?: Media[];
    updated_at?: string;
    user_id?: string;
    user_profiles?: UserProfile;
    post_id?:string
}

export interface Replies{
  content?: string;
  created_at?: string;
  id?: string;
  reply_media?: Media[];
  updated_at?: string;
  user_id?: string;
  reply_author?: UserProfile;
  parent_author?:{username:string};
  comment_id?:string;
  replying_to_id?:string
}
  