
import clsx from "clsx";
import React from "react";

import Image from 'next/image';
import { Skeleton } from "./ui/skeleton";

const Blogskeleton = ({ className, wfull }) => {
  return (
    <div className={clsx('bg-[#E9F4F8] p-3 rounded-3xl', wfull || "w-[300px]")}>
      {/* Skeleton for the Image */}
      <Skeleton className="h-[20rem] object-cover rounded-xl w-full" />

      <div className="flex p-1 pb-0 flex-col gap-1">
        {/* Skeleton for the Heading */}
        <Skeleton className="h-6 w-[80%]" />

        <div className="font-Circular pt-1 text-[12px] gap-8 text-[#5A7179] flex">
          {/* Skeleton for Date */}
          <Skeleton className="h-5 w-[5rem]" />
          {/* Skeleton for Author */}
          <Skeleton className="h-5 w-[5rem]" />
        </div>
      </div>
    </div>
  );
};

export default Blogskeleton;
