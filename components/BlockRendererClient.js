"use client";
import Image from "next/image";

export default function BlockRendererClient({ content }) {
  if (!content) return null;

  return (
    <div className="font-Neue font-medium max-w-[1600px] space-y-4">
      {content.map((block, index) => {
        if (block.type === "heading") {
          // Render heading based on the level
          switch (block.level) {
            case 1:
              return (
                <h1 key={index} className="text-4xl pt-4 font-bold">
                  {block.children[0].text}
                </h1>
              );
            case 2:
              return (
                <h2 key={index} className="text-3xl pt-4 font-semibold">
                  {block.children[0].text}
                </h2>
              );
            case 3:
              return (
                <h3 key={index} className="text-2xl pt-4  font-medium">
                  {block.children[0].text}
                </h3>
              );
            default:
              return (
                <h4 key={index} className="text-xl pt-4 font-medium">
                  {block.children[0].text}
                </h4>
              );
          }
        } else if (block.type === "paragraph") {
          // Render paragraph with multiple children
          return (
            <p key={index} className="text-base">
              {block.children.map((child, childIndex) => {
                if (child.type === "text") {
                  // Render bold text if bold property exists
                  return child.bold ? (
                    <strong key={childIndex}>{child.text}</strong>
                  ) : (
                    <span key={childIndex}>{child.text}</span>
                  );
                }
                return null; // Handle other child types if needed
              })}
            </p>
          );
        } else if (block.type === "image") {
          return (
            <div key={index} className="mb-4">
              <Image
                src={block.image.url}
                width={block.image.width}
                height={block.image.height}
                alt={block.image.alternativeText || ""}
              />
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}
