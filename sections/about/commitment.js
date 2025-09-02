import Padding from "@/components/padding";
import Valuecard from "@/components/valuecard";
import V1 from "@/public/icons/v1";
import V2 from "@/public/icons/v2";
import V3 from "@/public/icons/v3";
import V4 from "@/public/icons/v4";
import React from "react";

const Commitment = () => {
  return (
    <div className=" pt-[5rem]">
      <Padding>
        {/* <div className={" relative z-10 flex flex-col gap-2 "}>

                    <div className=' uppercase font-Neue font-bold text-[#000000]  md:max-w-[600px]  lg:w-full leading-tight tracking-tight text-[1.5rem] md:text-[2rem]' >
                        A commitment to continuous growth
                    </div>

                    <div className=' font-Circular text-[#858D90] w-[95%] font-light text-[0.9rem] max-w-[500px]'>
                        We believe local care is the heart of healthcare, and we’re dedicated to making sure patients can get the right care at the right time.
                    </div>
                </div> */}
        <div className=" flex   flex-col gap-8 py-[5rem]">
          <div className="w-full aspect-square md:aspect-auto md:flex-row  md:px-20 md:py-20 lg:pt-20 lg:pb-14 gap-4 bg-[#019FF3] rounded-full flex flex-col items-center justify-center     md:justify-between text-white">
            <div className=" font-Neue  leading-none text-[1.5rem] lg:text-[2.5rem] uppercase font-bold">
              Every recommendation includes
            </div>
            <div className="text-center font-Circular text-[#D2E8F4] md:text-start md:max-w-[480px] text-[14px] px-4">
              Get personalized, evidence-based supplement suggestions backed by
              peer-reviewed studies—like B12 for vegan fatigue or magnesium for
              poor sleep. Seamlessly integrates with wearables like Fitbit to
              optimize your health in real time.
            </div>
          </div>
          <div className="w-full aspect-square md:aspect-auto md:flex-row md:px-20 md:py-20 lg:pt-20 lg:pb-14 gap-4 bg-[#0C2730] rounded-full flex flex-col items-center justify-center      md:justify-between text-white">
            <div className=" font-Neue  leading-none text-[1.5rem] lg:text-[2.5rem] uppercase font-bold">
              Stay Informed
            </div>
            <div className="text-center font-Circular text-[#D2E8F4] md:text-start md:max-w-[480px] text-[14px] px-4">
              At Vitasense AI, our mission is to empower individuals to achieve
              optimal health through personalized, AI-driven nutrition.
            </div>
          </div>
        </div>
        <div className=" text-center gap-1 py-20 flex flex-col items-center">
          <div className=" font-Circular text-[#67757A] text-[14px]">
            Why Us
          </div>

          <div className=" uppercase font-Neue font-bold text-[#0E3746] max-w-[300px]  md:max-w-[600px] leading-tight tracking-tight text-[1.5rem] md:text-[3rem]">
            Rooted in Integrity
          </div>
          <div className=" grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-8 py-16 grid w-full">
            <Valuecard
              svg={<V1 />}
              heading={"Evidence-Based"}
              content={
                "All recommendations are rooted in peer-reviewed science. We cite sources like the NIH , WHO , and Examine.com for every nutrient link.."
              }
            />
            <Valuecard
              svg={<V2 />}
              heading={" Ethically Designed"}
              content={
                "Our product is ethically designed with no unproven claims, exaggerated promises, and includes clear disclaimers to prevent medical liability."
              }
            />
            <Valuecard
              svg={<V3 />}
              heading={"Hyper-Personalized"}
              content={
                "Unlike generic formulas, our suggestions consider diet restrictions, lifestyle data, and geography to provide truly personalized, relevant health guidance."
              }
            />
            <Valuecard
              svg={<V4 />}
              heading={"Safe & Secure"}
              content={
                "We ensure GDPR/HIPAA-compliant storage, use anonymized data for training, and never share personal health information with third parties."
              }
            />
          </div>
        </div>
      </Padding>
    </div>
  );
};

export default Commitment;
