"use client";
import React, { useEffect, useRef, useState } from "react";

const Marquee = ({ children, speed = 20 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const marqueeRef = useRef(null);
  const contentRef = useRef(null);
  const animationRef = useRef(null);
  const startTimeRef = useRef(null);
  const [contentWidth, setContentWidth] = useState(0);

  useEffect(() => {
    const marquee = marqueeRef.current;
    const content = contentRef.current;

    // Clone the content multiple times to create an infinite scrolling effect
    const cloneContent = () => {
      const clone1 = content.cloneNode(true);
      const clone2 = content.cloneNode(true);
      marquee.appendChild(clone1);
      marquee.appendChild(clone2);
    };

    cloneContent(); // Clone the content for seamless scrolling

    const handleResize = () => {
      setContentWidth(content.offsetWidth); // Update content width on resize
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Set initial content width

    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progress = timestamp - startTimeRef.current;
      const translateX = (progress / speed) % contentWidth;
      marquee.style.transform = `translateX(-${translateX}px)`;
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleReducedMotion = (e) => {
      if (e.matches) {
        cancelAnimationFrame(animationRef.current);
      } else {
        startTimeRef.current = null;
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    mediaQuery.addListener(handleReducedMotion);
    handleReducedMotion(mediaQuery);

    return () => {
      cancelAnimationFrame(animationRef.current);
      mediaQuery.removeListener(handleReducedMotion);
      window.removeEventListener("resize", handleResize);
    };
  }, [speed, contentWidth]);

  // useEffect(() => {
  //   if (isHovered) {
  //     cancelAnimationFrame(animationRef.current);
  //   } else {
  //     startTimeRef.current = null;
  //     animationRef.current = requestAnimationFrame(animate);
  //   }
  // }, [isHovered]);

  const animate = (timestamp) => {
    if (!startTimeRef.current) startTimeRef.current = timestamp;
    const progress = timestamp - startTimeRef.current;
    const translateX = (progress / speed) % contentRef.current.offsetWidth;
    marqueeRef.current.style.transform = `translateX(-${translateX}px)`;
    animationRef.current = requestAnimationFrame(animate);
  };

  return (
    <div className="marquee-container" style={{ overflow: "hidden", width: "100%" }}>
      <div
        className="marquee gap-10"
        ref={marqueeRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ display: "flex", width: "max-content" }}
      >
        <div
          className="marquee-content gap-10"
          ref={contentRef}
          style={{
            display: "flex",
            alignItems: "center",
          }}
        >
          {React.Children.map(children, (child, index) => (
            <span key={index} className="marquee-item">
              {child}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
