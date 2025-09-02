import clsx from "clsx";
import React from "react";

const Button = ({ text, className, wfull }) => {
  return (
    <div
      className={clsx(
        "  font-Circular tracking-[-2%]  font-normal hover:cursor-pointer flex justify-center  items-center  text-[0.8rem] md:text-[0.9rem] lg:text-[0.9rem] leading-none rounded-full ",
        className,
        wfull || "w-max"
      )}
    >
      {text}
    </div>
  );
};

export default Button;
