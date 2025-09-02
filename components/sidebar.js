"use client";
import React, { useEffect, useState } from "react";
import Padding from "./padding";

import Image from "next/image";
import { motion } from "framer-motion"; // Import Framer Motion
import { menuSlide } from "@/utils/anims";
import Curve from "./curve";
import Button1 from "./button1";
import { Globe, Linkdin, X } from "@/public/icons/footer";
import Link from "next/link";

const Sidebar = ({ hidden, setHidden }) => {
  const [hovered, setHovered] = useState(1);
  return (
    <motion.div
      variants={menuSlide}
      initial="initial"
      animate={hidden ? "initial" : "enter"}
      exit="exit"
      className={"bg-white  md:hidden fixed top-0 left-0 z-[40] w-full"}
    >
      <Padding className={" flex flex-col justify-between h-[100svh] pb-4"}>
        <div  onClick={()=>setHidden(false)} className=" pt-[5rem]  text-[1.5rem] text-[#696969] font-Circular   gap-4 h-[100svh] flex flex-col  ">
          <Link href={"/"}>Home</Link>
          <Link href={"/about"}>About</Link>
          <Link href={"/blogs"}>Blogs</Link>

        </div>
        <div onClick={()=>setHidden(false)}>

          <Button1 text={"Get Recommendations"} wfull={" w-full h-[50px]"} className={"  bg-[#019FF3] text-white"} />

          <div className=' flex  items-center pt-4    mx-auto w-max text-[#85969C] font-Circular text-[12px] gap-4'>
            <X />
            <Globe />
            <Linkdin />
          </div>
        </div>
      </Padding>
      <Curve hidden={hidden} />
    </motion.div>
  );
};

export default Sidebar;
