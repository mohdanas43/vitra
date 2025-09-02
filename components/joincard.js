import React from "react";

const Joincard = ({
  head,
  button,
  svg,
  about,
  bgColor = "#FFFFFF",
  isFirst = false,
}) => {
  const buttonBg = isFirst ? "#019FF3" : "#019FF330";
  const buttonTextColor = isFirst ? "#FFFFFF" : "#019FF3";

  return (
    <div
      className="flex flex-col gap-5 p-4  lg:min-w-[790px] rounded-xl"
      style={{ backgroundColor: bgColor }}
    >
      <div className="flex   items-center gap-2 justify-between">
        <div className="font-Circular font-medium text-[#000000] text-[1.095rem]">
          {head}
        </div>
        <div
          className="rounded-full flex w-[160px] h-14 justify-center gap-2 cursor-pointer  items-center "
          style={{
            backgroundColor: buttonBg,
            color: buttonTextColor,
          }}
        >
          <div className=" rounded-full font-Circular  leading-none text-[0.875rem]  font-normal">
            {button}
          </div>
          {isFirst && <div>{svg}</div>}
        </div>
      </div>
      <div className="max-w-[392.369140625px] text-[#06171D] text-[0.875rem] font-Circular font-normal ">
        {about}
      </div>
    </div>
  );
};

export default Joincard;
