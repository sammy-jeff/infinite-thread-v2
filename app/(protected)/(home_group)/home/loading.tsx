import { Skeleton } from "@/components/ui/skeleton";
import { EllipsisIcon } from "lucide-react";

export default function LoadingSkeleton() {
  // Initialize the array with a length of 4 and fill with 0s
  const array = new Array(4).fill(0);

  return (
    <>
      {array.map((_, index) => (
        <div
          key={index}
          className="min-h-[178px] w-full border-b border-b-[#2F3336] flex items-start p-3 gap-x-4 mt-4"
        >
          <Skeleton className="h-[50px] w-[50px] rounded-full" />
          <div className="flex-1 flex flex-col min-h-[178px] gap-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-x-2">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-4 w-16" />
              </div>
              <EllipsisIcon size={25} className="text-[#e7e9ea]" />
            </div>
            <div className="w-full h-full flex-1 flex flex-col gap-y-1">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-[150px] w-full mt-2" />
            </div>
            <div className="flex justify-between items-center mt-2">
              <Skeleton className="h-8 w-8 rounded-full" />
              <Skeleton className="h-8 w-8 rounded-full" />
              <Skeleton className="h-8 w-8 rounded-full" />
              <Skeleton className="h-8 w-8 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
