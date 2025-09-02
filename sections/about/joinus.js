import Joincard from "@/components/joincard";
import Padding from "@/components/padding";
import Rotatearrow from "@/public/icons/rotatearrow";
import React from "react";

const Joinus = () => {
  return (
    <Padding className={" bg-[#000000] py-[5rem]"}>
      {" "}
      <div className="flex flex-col gap-5 ">
        {" "}
        <div className={" relative z-10  flex flex-col gap-2 "}>
          <div className={" relative z-10 pb-[5rem] flex flex-col gap-2 "}>
            <div className=" font-Circular text-[14px] text-[#A6E0FF]">
              Join Us
            </div>
            <div className=" uppercase font-Neue font-bold text-[#FFFFFF]  md:max-w-[700px] leading-tight tracking-tight text-[1.5rem] md:text-[2.5rem]">
              For Users and Partners Alike — Let’s Build a Healthier Future
              Together
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5 self-end ">
          <Joincard
            head="For Users"
            button="Start quiz"
            about="Start your free quiz today and explore nutrients that align with your lifestyle."
            svg={<Rotatearrow />}
            isFirst={true}
          />
          <Joincard
            head="Nutritionists"
            button="Connect With Us"
            about="License our tool for your clinic."
          />
          <Joincard
            head="Employers"
            button="Connect With Us"
            about="Enhance your wellness programs."
          />
          <Joincard
            head="Supplement Brands"
            button="Connect With Us"
            about="Reach users seeking your products."
          />
        </div>
      </div>
    </Padding>
  );
};

export default Joinus;
