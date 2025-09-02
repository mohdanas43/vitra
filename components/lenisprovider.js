"use client";
import Lenis from "lenis";
import React, { useEffect } from "react";

const Lenisprovider = ({ children }) => {
  useEffect(() => {
    const lenis = new Lenis();
    lenis.on("scroll", (e) => {});
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);
  return <div>{children}</div>;
};

export default Lenisprovider
