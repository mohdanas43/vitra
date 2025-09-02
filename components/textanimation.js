"use client"
import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import clsx from 'clsx';
import { cubicBezier } from "framer-motion";

const Textanimation = ({ children, delay = 0, className, className1 }) => {
    const ref = useRef(null);
    const isinview = useInView(ref, { amount: 'some', once: true });

    const charVariants = {
        hidden: { y: "15vw" }, // Start off-screen (below)
        visible: { y: 0 },  // Animate to visible position
    };

    // Check if children is a string, and if so, split it into characters
    const characters = typeof children === 'string' ? children.split('') : [children];

    return (
        <motion.div
            ref={ref}
            className={clsx('w-max', className)}
            initial="hidden"
            animate={isinview ? "visible" : "hidden"}
            variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1 }
            }}
            transition={{
                delay: delay,  // Delay the start of the entire animation
                duration: 0.5, // You can tweak the duration of the fade-in
                ease: 'easeInOut'
            }}
        >
              <div className={clsx("overflow-y-hidden w-full", className1)}>
                {characters.map((char, charIndex) => (
                    <motion.span
                        key={charIndex}
                        initial="hidden"
                        animate="visible"
                        variants={charVariants}
                        transition={{
                            duration: 0.75, // Duration for each character
                            delay: delay + charIndex * 0.1, // Staggered animation per character
                            ease: cubicBezier(.28, .53, .33, .94),
                        }}
                        style={{ display: 'inline-block' }}
                    >
                        {char === ' ' ? '\u00a0' : char} {/* Replace spaces with non-breaking spaces */}
                    </motion.span>
                ))}
            </div>
        </motion.div>
    );
};

export default Textanimation;