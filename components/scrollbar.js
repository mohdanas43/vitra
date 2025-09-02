"use client";
import React, { useEffect, useRef, useState } from "react";
const Scrollbar = ({ container1 }) => {
  // const containerref = useRef(null);
  const [scrollprogress, setscrollprogress] = useState(0);
  useEffect(() => {
    const scrollhandle = () => {
      const container = container1.current;
      const totalwidth = container.scrollWidth - container.clientWidth;
      const position = container.scrollLeft;
      const progress = (position / totalwidth) * 100;
      setscrollprogress(progress);
    };
    const container = container1.current;
    container?.addEventListener("scroll", scrollhandle);
    return () => {
      container?.removeEventListener("scroll", scrollhandle);
    };
  }, [container1]);
  return (
    <div className="   w-[50%]  lg:w-[30%] px-6 rounded-full ">
      <div className=" bg-[#D3D3D3]  rounded-full w-100%">
        <div
          className=" h-[3px] rounded-full z-50 bg-[#0E3746]"
          style={{ width: `${scrollprogress}%` }}
        ></div>
      </div>
    </div>
  );
};
export default Scrollbar;
