import { Skeleton } from "@/components/ui/skeleton"
import React from "react";

const Singleblogskeleton = () => {
  return (
    <div className=" w-full space-y-2">
      <Skeleton className="lg:h-10 h-8 lg:w-[35rem] bg-[#959090] w-[80%]"></Skeleton>
      <Skeleton className="lg:h-10 h-8 lg:w-[31rem]  bg-[#959090] w-[85%]"></Skeleton>
      <Skeleton className=" lg:h-10 h-8 lg:w-[15rem]  bg-[#959090] w-[60%]"></Skeleton>

      <div className=" flex justify-between py-8 pb-10 ">
        <div className=" space-y-1.5">
          <Skeleton className="h-4 w-[3rem] bg-[#959090] lg:w-[4rem]"></Skeleton>
          <Skeleton className="h-4 w-[4rem] bg-[#959090] lg:w-[5rem]"></Skeleton>
        </div>
        <div className=" flex gap-4">
          <div className=" space-y-1.5">
            <Skeleton className="h-4 w-[3rem] bg-[#959090] lg:w-[4rem]"></Skeleton>
            <Skeleton className="h-4 w-[4rem] bg-[#959090] lg:w-[5rem]"></Skeleton>
          </div>
          <div className=" space-y-1.5">
            <Skeleton className="h-4 w-[3rem] bg-[#959090]  lg:w-[4rem]"></Skeleton>
            <Skeleton className="h-4 w-[4rem] bg-[#959090]  lg:w-[5rem]"></Skeleton>
          </div>
        </div>
      </div>
      <Skeleton className="h-[25rem] xl:h-[33rem] bg-[#959090]  3xl:h-[44rem] w-full ">
        {" "}
      </Skeleton>
      <div className=" flex flex-col w-full items-end pt-8 md:pr-12 ">
        <div className=" space-y-2 w-full  ">
          <Skeleton className="md:w-[10rem] w-[40%] bg-[#959090]   h-6 ">
            {" "}
          </Skeleton>
          <Skeleton className="md:w-[25rem] w-[70%] bg-[#959090]  h-6"></Skeleton>
          <Skeleton className="md:w-[10rem] w-[40%] bg-[#959090]   h-6"></Skeleton>
        </div>
      </div>
    </div>
  );
};

export default Singleblogskeleton;
