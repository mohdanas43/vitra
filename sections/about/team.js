import Padding from "@/components/padding";
import Teamcard from "@/components/teamcard";
import React from "react";
import T1 from "../../public/images/t1.png";
import T2 from "../../public/images/t2.png";
import T3 from "../../public/images/t3.png";
import T4 from "../../public/images/t4.png";
import T5 from "../../public/images/t5.png";
import T6 from "../../public/images/t6.png";
import T7 from "../../public/images/t7.png";
import T8 from "../../public/images/t8.png";
// import T9 from "../../public/images/t9.png";
import T10 from "../../public/images/t10.png";
import T11 from "../../public/images/t11.jpeg";
import T12 from "../../public/images/t12.png";
import T13 from "../../public/images/t13.jpeg";
import T14 from "../../public/images/t14.jpeg";
import T15 from "../../public/images/t15.jpeg";
import T16 from "../../public/images/t16.jpeg";
import T17 from "../../public/images/t17.jpeg";

const Team = () => {
  const vitaSenseTeam = [
    {
      name: "Venu (Founder)",
      role: "AI is already revolutionizing the way we work and do our day to day chores, am excited about adopting AI, and looking forward to this journey with VitaSenseAI!! ",
      linkedIn:
        "https://in.linkedin.com/in/madhav-v-g-b83485255?original_referer=https%3A%2F%2Fwww.google.com%2F",
      content: "",
      src: T1,
    },
    // {
    //   name: "Sri Latha",
    //   role: "Director & Advisor.",

    //   content:
    //     "Together, we are shaping a future where technology enhances human potential and supports meaningful growth in every aspect of life.",
    //   src: T9,
    // },
    {
      name: "Surya",
      role: "AI serves as the compass of innovation, guiding our VitaSense solutions to empower communities, just as roots anchor a tree firmly in the ground.)",
      linkedIn: "https://www.linkedin.com/in/surya-chaitanya-mareedu",
      content: "",
      src: T2,
    },
    {
      name: "Smaran",
      role: "I am proud to be a part of the vision to assist and empower individuals through AI driven insights and personalization at VitaSense AI",
      linkedIn: "https://www.linkedin.com/in/smaran-g-b98a1028b",
      content: "",
      src: T6,
    },
    {
      name: "Akshitha",
      role: "AI is transforming how we tackle challenges, offering creative solutions across various fields. At VitaSense, I’m eager to be part of the innovation frontier!",
      linkedIn:
        "https://www.linkedin.com/in/aksshithaa-i?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      content: "",
      src: T3,
    },
    {
      name: "Vaibhav",
      role: "AI is the new electricity of the 21st century. Looking forward to our VitaSense solutions nourishing the world, just as a bulb lights up the night.",
      linkedIn: "https://www.linkedin.com/in/vaibhav-sav",
      content: "",
      src: T4,
    },
    {
      name: "Sahithi",
      role: "Leveraging artificial intelligence (AI) at the forefront of innovation, I’m driven to push boundaries and create meaningful impact through VitaSenseAI.",
      linkedIn: "https://www.linkedin.com/in/sahithipriya-polepalle",
      content: "",
      src: T5,
    },
    {
      name: "Priyatham",
      role: " AI isn't just transforming industries—it's reshaping the way we approach problem-solving. At VitaSenseAI, I'm thrilled to be part of this innovat",
      linkedIn: "https://www.linkedin.com/in/priyatham-konda",
      content: "",
      src: T7,
    },
    {
      name: "Vinutna",
      role: "AI is unlocking doors to new opportunities every day, and I’m eager to explore its full potential with VitaSenseAI ",
      linkedIn: "https://www.linkedin.com/in/vinutna-polisetti-410a47215",
      content: "",
      src: T8,
    },
    {
      name: "Reeni Reddy Pinninti  ",
      role: "AI is the key to a smarter future and at VitaSenseAI we are building a solution that will transform the industry and I'm thrilled to be starting my journey here, I am looking forward to learning a lot here, plan to enjoy working with other smart colleagues.",
      linkedIn: "https://www.linkedin.com/in/reeni-reddy-pinninti/",
      content: "",
      src: T10,
    },
    {
      name: "Sai Sri Lakshmi (Senior Intern)",
      role: "AI and ML are constantly evolving, and at VitaSenseAI,I see a great chance to be part of something new and exciting. I’m looking forward to trying out fresh ideas, learning more each day, and working with smart and creative minds and see where this path leads",
      linkedIn:
        "https://www.linkedin.com/in/sai-sri-lakshmi-medepudi-539007235?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",

      content: "",
      src: T11,
    },

    {
      name: "Talib",
      role: "At VitaSenseAI, we transform bold ideas into meaningful, real-world solutions through innovation and purpose-driven design. Every breakthrough is crafted to create lasting impact and elevate everyday lives",
      linkedIn: "http://linkedin.com/in/mohd-talib-b86a05194",

      content: "",
      src: T12,
    },
    {
      name: "Karthik",
      role: "I’m here to build AI that doesn’t just predict outcomes but transforms lives by making technology feel like intuition. At VitaSenseAI, I want to learn how to turn raw data into deeply personal experiences where every insight feels less like an algorithm and more like a reflection of you.",
      linkedIn: "https://www.linkedin.com/in/pothukuchhi-karthikik-5369a1250/",

      content: "",
      src: T13,
    },
    {
      name: "Vedant",
      role: "At VitaSenseAI, I get to do what I love: apply AI to make people’s lives better. It’s a place where learning never stops and innovation is part of the everyday",
      linkedIn: "https://www.linkedin.com/in/vedant-malpani-087a98280/",

      content: "",
      src: T14,
    },
    {
      name: "Prathyusha ",
      role: "As I see AI has become most essential in every industry. At Vitasense I wanted to understand and explore how insightful can AI be to the complicated situations.",
      linkedIn: "#",

      content: "",
      src: T15,
    },
    {
      name: "Ramya ",
      role: " I see VitaSenseAi as a transformative step in precision nutrition, harnessing AI, machine learning, and deep learning to deliver hyper-personalized supplement recommendations—enhancing efficacy, safety, and long-term health outcomes through intelligent, data-driven insights.",
      linkedIn:
        "https://www.linkedin.com/in/sreergunukula?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app ",

      content: "",
      src: T16,
    },
    {
      name: "Ajith",
      role: "Personalized healthcare is crucial, and VitaSense has the capability to achieve just that. Exciting times ahead, glad to contribute to the product development.",
      linkedIn:
        "https://www.linkedin.com/in/ajith-sai?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app ",

      content: "",
      src: T17,
    },
  ];
  return (
    <div className=" bg-[#000000] py-[5rem]">
      <Padding>
        <div className={" relative z-10  flex flex-col gap-2 "}>
          <div className={" relative z-10 pb-[5rem] flex flex-col gap-2 "}>
            <div className=" font-Circular text-[14px] text-[#A6E0FF]">
              Meet the Team
            </div>
            <div className=" uppercase font-Neue font-bold text-[#FFFFFF]  md:max-w-[800px] leading-tight tracking-tight text-[1.5rem] md:text-[3rem]">
              A team with deep backgrounds in healthcare and enterprise
              technology.
            </div>
          </div>
        </div>
        <div className=" grid gap-12 py-24 grid-cols-1  md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
          {vitaSenseTeam.map((member, index) => (
            <Teamcard
              key={index}
              name={member.name}
              content={member.content}
              link={member.linkedIn}
              role={member.role}
              src={member.src}
            />
          ))}
        </div>
      </Padding>
    </div>
  );
};

export default Team;
