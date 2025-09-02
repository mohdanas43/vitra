import Commitment from "@/sections/about/commitment";
import Hero from "@/sections/about/hero";
import Joinus from "@/sections/about/joinus";
import Partnership from "@/sections/about/partnership";
import Team from "@/sections/about/team";
import Pack from "@/sections/home/pack";
import React from "react";

const Page = () => {
  return (
    <div>
      <Hero />
      <Commitment />
      <Team />
      <Partnership />
      <Joinus />
      <Pack />
    </div>
  );
};

export default Page;
