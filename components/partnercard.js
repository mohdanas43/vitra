import Image from "next/image";
import React from "react";

const Partnercard = ({ src, name }) => {
  return (
    <div className="flex flex-col gap-4     ">
      <div>
        <Image src={src} className="w-full h-full object-cover" />
      </div>
      <div className="text-[1.2rem] text-[#FFFFFF] font-Neue font-medium ">
        {name}
      </div>
    </div>
  );
};

export default Partnercard;
