'use client';
import { useToast } from '@/hooks/use-toast';
import { createClient } from '@/utils/supabase/client';
import React, { Dispatch, TransitionStartFunction, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

interface Media {
  url: string;
  type: string;
}

const usePostMediaUpload = (
  files: FileList | null,
  startTransition: TransitionStartFunction,
  setMedia: Dispatch<React.SetStateAction<Media[]>>,
  bucket:string,
  folder:string
) => {
  const supabase = createClient();
  const MAX_MEDIA_UPLOADS = 4;
  const { toast } = useToast();

  const id = uuidv4();

  useEffect(() => {
    const uploadMedia = async () => {
      const fileCheck = files as FileList;

      if (fileCheck.length > MAX_MEDIA_UPLOADS) {
        toast({
          description: (
            <h3 className="font-bold">
              You can only upload up to {MAX_MEDIA_UPLOADS} media items
            </h3>
          ),
        });
      } else {
        try {
          const uploadPromises = Array.from(fileCheck).map(async (file) => {
            const fileType = file.type;

            const { error } = await supabase.storage
              .from(bucket)
              .upload(`${folder}/${file.name}${id}`, file, {
                upsert: true,
              });

            if (error) {
              console.error('Upload error:', error.message);
              throw error;
            }

            const { data } = await supabase.storage
              .from(bucket)
              .getPublicUrl(`${folder}/${file.name}${id}`);

            return { url: data.publicUrl, type: fileType };
          });

          const mediaInfo = await Promise.all(uploadPromises);
          setMedia((prev: Media[]) => [...prev, ...mediaInfo]);
        } catch (error) {
          console.log('Error during upload:', error);
        }
      }
    };

    if (files) {
      startTransition(() => uploadMedia());
    }
  }, [files, setMedia, startTransition]);
};

export default usePostMediaUpload;
