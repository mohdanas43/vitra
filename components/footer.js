import React from "react";
import Textanimation from "./textanimation";
import Padding from "./padding";
import { Globe, Linkdin, X } from "@/public/icons/footer";

const Footer = () => {
  return (
    <div className="  py-4 flex flex-col gap-4">
      <Padding>
        <div className=" text-[19vw] flex   h-[14.5vw]    w-full text-[#90A0A6] leading-[0.8] overflow-hidden  justify-center   tracking-tighter  font-Gilroy font-semibold">
          <Textanimation>vitasenseai</Textanimation>
        </div>
      </Padding>
      <Padding
        className={
          " flex justify-between border-y-[1px] items-center border-[#CEDADF] py-4 leading-none"
        }
      >
        <div className=" flex text-[#85969C] font-Circular text-[12px] md:text-[16px] gap-4">
          <div>Home</div>
          <div>About</div>
          <div>Blogs</div>
        </div>

        <div className=" flex  items-center text-[#85969C] font-Circular text-[12px] gap-4">
          <X />
          <Globe />
          <Linkdin />
        </div>
      </Padding>
      <Padding
        className={
          " flex justify-between      items-center border-[#CEDADF] py-4 leading-none"
        }
      >
        <div className="  font-medium text-[#85969C]  font-Circular text-[12px] max-w-[700px] leading-5  md:text-[16px] gap-4">
          Legal Disclaimer :{" "}
          <span className="text-[#85969CF2] font-Circular font-normal  md:text-[16px]">
            This tool is for educational purposes only. It does not replace
            professional medical advice. Always consult a licensed healthcare
            provider before taking supplements
          </span>
        </div>
        <div className=" flex text-[#85969C] font-Circular text-[12px] md:text-[16px] gap-4">
          © 2024, Vitasense ai.
        </div>
      </Padding>
    </div>
  );
};

export default Footer;
