'use client';
import { deletePostPicture } from '@/app/actions';
import { CarouselItem } from '@/components/ui/carousel';
import { X } from 'lucide-react';
import Image from 'next/image';
import React, { Dispatch, useTransition } from 'react';

export interface MediaItem {
  url: string;
  type: string;
}

interface PostImagesProps {
  med: MediaItem;
  setMedia: Dispatch<React.SetStateAction<MediaItem[]>>;
  media: MediaItem[];
  bucket:string;
  folder:string
}

const PostImages: React.FC<PostImagesProps> = ({ med, setMedia, media,bucket,folder }) => {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(() => {
      deletePostPicture(med.url,bucket,folder)
        .then(() => {
          console.log('deleted successfully!!');
          
          const filteredMedia = media.filter((medFil) => medFil.url !== med.url);
          setMedia(filteredMedia);
        })
        .catch((err) => console.log(err));
    });
  };

  return (
    <CarouselItem className={`${isPending && 'opacity-35'} relative w-[200px] h-[300px]`}>
      {med?.type.startsWith('image')&&<Image src={med.url} alt="post_image" fill className="w-full h-full object-cover" />}
      {med?.type.startsWith('video')&&<video src={med.url} autoPlay={false} controls className='w-full h-full object-cover'/>}
      <button
        className="absolute z-[10] top-0 h-[40px] w-[40px] rounded-full flex justify-center items-center bg-black opacity-55"
        onClick={handleDelete}
        disabled={isPending}
      >
        <X size={25} color="#e7e9ea" />
      </button>
    </CarouselItem>
  );
};

export default PostImages;
