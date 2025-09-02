import React from "react";
import Abouthero from "@/public/images/abouthero.png";
import Padding from "@/components/padding";
import Image from "next/image";
const Hero = () => {
  return (
    <div className=" bg-[#06171D] py-[12rem] md:py-[10rem] pb-[5rem]  w-full">
      <Padding>
        <div className={" relative z-10 pb-[5rem] flex flex-col gap-2 "}>
          <div className=" font-Circular text-[14px] text-[#A6E0FF]">
            About VitaSenseAI
          </div>
          <div className=" uppercase font-Neue font-bold text-[#FFFFFF]  md:max-w-[650px] leading-tight tracking-tight text-[1.5rem] md:text-[3rem]">
            Your Personalized Path to Better Health
          </div>

          <div className=" font-Circular text-[#A3C3CF] font-light text-[0.9rem] max-w-[600px]">
            At Vitasense, we know that improving clinician capacity means
            improving healthcare accessibility and outcomes. That’s why we’re
            dedicated to creating consumer-grade solutions that enable
            operational efficiency at every stage of the care journey.
          </div>
        </div>
        <Image className="  object-cover min-h-[15rem] " src={Abouthero} />
        <div className=" flex md:justify-end py-[5rem] lg:justify-center">
          <div className=" flex flex-col gap-16 relative z-10   w-max  ">
            <div className={" flex flex-col gap-2 "}>
              <div className=" uppercase font-Neue font-bold text-[#FFFFFF]  md:max-w-[500px] leading-tight tracking-tight text-[1.5rem] md:text-[2rem]">
                Our Mission
              </div>

              <div className=" font-Circular text-[#A3C3CF] font-light text-[0.9rem] flex flex-col gap-8  md:max-w-[500px]">
                <div className="leading-8">
                  {" "}
                  At VitaSenseAI , we believe in empowering individuals to take
                  control of their wellness journey—without guesswork, risk, or
                  confusion.{" "}
                </div>{" "}
                <div className="leading-8">
                  {" "}
                  Millions of people take supplements daily, but most lack the
                  tools to make informed choices. We’re solving this with
                  AI-driven, symptom-based recommendations that prioritize
                  evidence , ethics , and personalization .
                </div>{" "}
                <div className="leading-8">
                  {" "}
                  We don’t diagnose medical conditions. We help you explore
                  science-backed nutrients linked to your unique needs.
                </div>
              </div>
            </div>
            <div className={" relative z-10   w-max  flex flex-col gap-2 "}>
              <div className=" uppercase font-Neue font-bold text-[#FFFFFF]  md:max-w-[500px] leading-tight tracking-tight text-[1.5rem] md:text-[2rem]">
                How It Works
              </div>

              <div className=" font-Circular text-[#A3C3CF] font-light text-[0.9rem] flex flex-col gap-5  md:max-w-[500px]">
                <div className=""> Answer a quick questionnaire about:</div>{" "}
                <div className="">
                  {" "}
                  1 Symptoms (e.g., fatigue, hair loss, brain fog).
                </div>{" "}
                <div className="">
                  {" "}
                  2 Lifestyle (activity level, sleep, stress).
                </div>{" "}
                <div className=""> 3 Diet (vegan, gluten-free, allergies).</div>
                <div className="">
                  {" "}
                  4 Geography (sunlight exposure, climate)
                </div>
              </div>
            </div>
          </div>
        </div>
      </Padding>
    </div>
  );
};

export default Hero;
