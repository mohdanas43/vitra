"use client";
import { useState, useEffect, useRef } from "react";

const useCenterOnYAxis = (words) => {
  const [centeredIndex, setCenteredIndex] = useState(null);
  const elementsRef = useRef([]);
  const requestRef = useRef(null); // To store the animation frame request

  useEffect(() => {
    const handleScroll = () => {
      // Cancel any previous animation frame request
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }

      // Request a new animation frame for the next scroll event
      requestRef.current = requestAnimationFrame(() => {
        const windowCenterY = window.innerHeight / 2;
        let closestIndex = null;
        let minDistance = Infinity;

        elementsRef.current.forEach((el, index) => {
          if (el) {
            const rect = el.getBoundingClientRect();
            const elementCenterY = rect.top + rect.height / 2;
            const distance = Math.abs(windowCenterY - elementCenterY);

            if (distance < minDistance) {
              minDistance = distance;
              closestIndex = index;
            }
          }
        });

        // Only update state if the index has changed
        if (closestIndex !== centeredIndex) {
          setCenteredIndex(closestIndex);
        }
      });
    };

    // Initial check when the component mounts
    handleScroll();

    // Attach scroll and resize event listeners
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      // Clean up the event listeners and animation frame request
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [centeredIndex, words]); // Track `centeredIndex` and `words` dependencies

  // Clear `elementsRef` when `words` change
  useEffect(() => {
    elementsRef.current = [];
  }, [words]);

  return { centeredIndex, elementsRef };
};

export default useCenterOnYAxis;
