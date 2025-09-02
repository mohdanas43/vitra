"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Curve = ({ hidden }) => {
  const [windowHeight, setWindowHeight] = useState(0);

  useEffect(() => {
    // Update the window height after the component mounts
    setWindowHeight(window.innerHeight);

    // Optional: Add a resize listener to handle window resizing
    const handleResize = () => setWindowHeight(window.innerHeight);
    window.addEventListener("resize", handleResize);

    // Cleanup the event listener on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const initialPath = `M100 0 L200 0 L200 ${windowHeight} L100 ${windowHeight} Q-100 ${
    windowHeight / 2
  } 100 0`;
  const targetPath = `M100 0 L200 0 L200 ${windowHeight} L100 ${windowHeight} Q100 ${
    windowHeight / 2
  } 100 0`;

  const curve = {
    initial: {
      d: initialPath,
    },
    enter: {
      d: targetPath,
      transition: { duration: 1, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: initialPath,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
    },
  };

  return (
    <svg className="svgCurve">
      <motion.path
        variants={curve}
        initial="initial"
        animate={hidden ? "initial" : "enter"}
        exit="exit"
      ></motion.path>
    </svg>
  );
};

export default Curve;
