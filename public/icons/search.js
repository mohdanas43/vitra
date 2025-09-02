import React from "react";

const Search = ({ height, width, color }) => {
  return (
    <div>
      <svg
        width={height}
        height={width}
        viewBox="0 0 17 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8.14585 15.375C11.8623 15.375 14.875 12.3623 14.875 8.64585C14.875 4.92944 11.8623 1.91669 8.14585 1.91669C4.42944 1.91669 1.41669 4.92944 1.41669 8.64585C1.41669 12.3623 4.42944 15.375 8.14585 15.375Z"
          stroke={color || "#ADB6C2"}
          stroke-width="1.0625"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M15.5834 16.0834L14.1667 14.6667"
          stroke={color || "#ADB6C2"}
          stroke-width="1.0625"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>
  );
};

export default Search;
