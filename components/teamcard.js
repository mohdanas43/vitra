"use client";
import B from "@/public/icons/b";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const Teamcard = ({ src, name, role, content, link }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => {
        setHovered(true);
      }}
      onMouseLeave={() => {
        setHovered(false);
      }}
      className=" bg-[#0C2730] p-4 rounded-3xl"
    >
      <div className=" overflow-hidden relative h-[20rem]">
        <Image className=" h-[20rem] object-cover rounded-xl" src={src} />
        <div
          style={{
            background:
              "linear-gradient(0deg, rgba(0, 0, 0, 0.8) 30.1%, rgba(0, 0, 0, 0) 100%)",
          }}
          className={clsx(
            "absolute flex flex-col gap-4 transition-all duration-300 bottom-0 p-4 w-full",
            hovered ? " translate-y-0" : " translate-y-[100%]"
          )}
        >
          <div className="text-[12px] text-[#DBDBDB]">{content}</div>
          {link && (
            <Link href={link}>
              <B />
            </Link>
          )}
        </div>
      </div>
      <div className=" pt-4">
        <div className=" font-Circular text-[#FFFFFF]">{name}</div>
        <div className=" font-Circular text-[#DEF3FA] text-[12px]">{role}</div>
      </div>
    </div>
  );
};

export default Teamcard;
