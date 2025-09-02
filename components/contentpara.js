import React from "react";

const Contentpara = ({ content }) => {
    const formatContent = (content) => {
        // Split content into lines
        const lines = content.split('\n').map((line) => {
          // Format bullet points
          if (line.startsWith('- ')) {
            return `<li class="text-[#DFDFDF] font-normal text-[0.95rem] pb-1 font-Neue">${line.substring(2)}</li>`;
          }
          // Format bold text (both ** and *)
          return line
            .replace(/\*\*(.*?)\*\*/g, (match, p1) => {
              return `<span class="font-bold   text-[1.1rem]">${p1}</span>`;
            })
            .replace(/\*(.*?)\*/g, (match, p1) => {
              return `<span class="font-bold  pt-10  text-[1.1rem]">${p1}</span>`;
            })
            .replace(/\b\d+\.\s/g, (match) => {
              return `<span class="font-bold  pt-10  text-[1.1rem]">${match}</span>`;
            });
        });
    
        // Join the lines back together
        return lines.join('<br />');
      };
    
      const formattedContent = formatContent(content);
  return (
    <div className="flex">
      <div className="xl:w-[90%] max-w-[1000px]">
        <div
          className="text-[#DFDFDF] font-normal text-[0.95rem] pb-3 font-Neue"
          dangerouslySetInnerHTML={{ __html: formattedContent }}
        />
      </div>
    </div>
  );
};

export default Contentpara;
