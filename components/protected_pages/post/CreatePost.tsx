'use client';
import usePostMediaUpload from '@/customs/usePostMediaUpload';
import { User } from '@supabase/supabase-js';
import {Loader,UploadCloudIcon,X } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, {
  ChangeEvent,
  FormEvent,
  useRef,
  useState,
  useTransition,
} from 'react';
import PostImages from './PostImages';
import { Carousel, CarouselContent } from '@/components/ui/carousel';
import { createPost } from '@/app/actions';
import { userState } from '@/contexts/user';
import avatar from '@/assets/user_avatar.png'
import { handleInput } from '@/lib/helpers';
export interface Media {
  url: string;
  type: string;
}

interface PostCreateProps {
  user: User | null;
}

const PostCreate = ({ user }: PostCreateProps) => {
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [media, setMedia] = useState<Media[]>([]);
  const [mediaFile, setMediaFile] = useState<FileList | null>(null);
  const [isPending, startTransition] = useTransition();
  const [postContent, setPostContent] = useState<string>('');
  const [postPending, startPostTransition] = useTransition();
  const { user: poster } = userState((state) => state);

  usePostMediaUpload(mediaFile, startTransition, setMedia,'posts','media');

  

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files;
    if (file) {
      setMediaFile(file);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    startPostTransition(() => {
      createPost(postContent, media, poster?.id as string)
        .then((res) => {
          setPostContent('');
          setMedia([]);
          router?.push(`/`);
        })
        .catch((err) => console.log(err));
    });
  };
  console.log(media,media.length);
  
  return (
    <form
      className="bg-black max-h-screen lg:max-h-[500px] overflow-y-auto  w-[min(100%,600px)] p-3 rounded-xl flex flex-col gap-y-4"
      onSubmit={handleSubmit}
    >
      <div>
        <button type="button" onClick={() => router.back()}>
          <X size={20} color="#e7e9ea" />
        </button>
      </div>
      <div className="flex-1 border-b-[1px] border-b-[#2f3336] flex gap-x-3 py-3">
        <div className="relative h-[45px] w-[45px] rounded-full">
          <Image
            src={user?.user_metadata?.userAvatar || avatar}
            alt="user picture"
            fill
            className="h-full w-full object-cover rounded-full"
          />
        </div>
        <textarea
          ref={textareaRef}
          value={postContent}
          onInput={()=>handleInput(textareaRef)}
          className="w-full bg-black text-white border-none outline-none resize-none overflow-auto"
          placeholder="What’s happening?"
          rows={1}
          style={{ maxHeight: '200px' }}
          onChange={(e) => setPostContent(e.target.value)}
        />
      </div>
      {isPending && <Loader size={25} color="#116466" className="animate-spin" />}
      {media.length > 0 && (
        <Carousel className="flex-1 w-full h-full">
          <CarouselContent className="w-full h-full flex gap-3">
            {media.map((med, i: number) => (
              <PostImages key={i} med={med} setMedia={setMedia} media={media} bucket='posts' folder='media' />
            ))}
          </CarouselContent>
        </Carousel>
      )}
      <div className="flex flex-[0.2] items-center justify-between">
        <label
          htmlFor="post_media"
          className={`${media.length > 0 && 'opacity-35 pointer-events-none'} flex items-center cursor-pointer gap-x-1`}
        >
          <UploadCloudIcon size={25} color="#116466" />
          <span className="text-[#e7e9ea] font-semibold">Upload media</span>
        </label>
        <input
          type="file"
          id="post_media"
          className="hidden"
          multiple
          accept="image/*,video/*"
          onChange={handleChange}
        />
        <button
          type="submit"
          className={`${postPending && 'opacity-30'} py-1 px-5 w-fit h-fit bg-[#116466] text-[#e7e9ea] flex justify-end items-center text-center font-bold rounded-full`}
          disabled={postPending}
        >
          Post
        </button>
      </div>
    </form>
  );
};

export default PostCreate;
