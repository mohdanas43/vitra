import Padding from "@/components/padding";
import Partnercard from "@/components/partnercard";
import React from "react";
import wellness from "../../public/images/wellness.png";
import nutritionist from "../../public/images/nutritionist.png";
import supplement from "../../public/images/supplement.png";

const Partnership = () => {
  return (
    <Padding className={"bg-[#06171D] py-[5rem]"}>
      <div>
        {" "}
        <div
          className={
            " relative z-10 pb-[5rem] flex flex-col items-center gap-2 "
          }
        >
          <div className=" font-Circular text-[14px] text-[#D2E8F4]">
            We collaborate with
          </div>
          <div className=" uppercase font-Neue font-bold text-[#FFFFFF]  md:max-w-[800px] leading-tight tracking-tight text-[1.5rem] md:text-[2.3rem]">
            Partnerships & Validation
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 ">
          <Partnercard src={wellness} name={"Corporate Wellness Programs"} />
          <Partnercard src={nutritionist} name={"nutritionist "} />
          <Partnercard src={supplement} name={"Supplement Brands"} />
        </div>
        <div
          className={
            " relative z-10 pt-[5rem] flex flex-col items-center gap-2 "
          }
        >
          <div className=" uppercase font-Neue font-bold text-[#FFFFFF]  md:max-w-[800px] leading-tight tracking-tight text-[1.5rem] md:text-[2.3rem]">
            Ethical Commitment
          </div>
          <div className=" font-Circular text-[14px] text-[#D2E8F4] max-w-[430px] text-center ">
            We prioritize transparency, privacy, and ethics—never claiming to
            treat diseases, always citing sources, and protecting your
            anonymized data.
          </div>
        </div>
      </div>
    </Padding>
  );
};

export default Partnership;
