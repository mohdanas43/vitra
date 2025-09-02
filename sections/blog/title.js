"use client";
import Padding from "@/components/padding";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { fetchblogsbyslug } from "@/api/fetchblogwithslug";
import BlockRendererClient from "@/components/BlockRendererClient";
import Singleblogskeleton from "@/components/singleblogskeleton";

const Title = () => {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug");
  const [blogData, setBlogData] = useState(null);
  const [thumnailurl, setthumbnailurl] = useState("");
  const [author, setauthor] = useState("");
  const [category, setcategory] = useState("");
  const [loading, setloading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!slug) { 
        setError(true);
        setloading(false);
        return;
      }

      try {
        const response = await fetchblogsbyslug(slug);
        
        // Check if response and its data exist
        if (response?.data?.[0]?.attributes) {
          const blogAttributes = response.data[0].attributes;
          setBlogData(blogAttributes);
          
          // Safely set thumbnail URL
          const thumbnailUrl = blogAttributes?.thumbnail?.data?.attributes?.url;
          setthumbnailurl(thumbnailUrl || "");

          // Safely set author
          const authorName = blogAttributes?.author?.data?.attributes?.author;
          setauthor(authorName || "Unknown Author");

          // Safely set category
          const categoryName = blogAttributes?.category?.data?.attributes?.Category;
          setcategory(categoryName || "Uncategorized");
          
          setloading(false);
        } else {
          setError(true);
          setloading(false);
        }
      } catch (error) {
        console.error("Error fetching blog data:", error);
        setError(true);
        setloading(false);
      }
    };

    fetchData();
  }, [slug]);

  if (loading) {
    return (
      <Padding>
        <div className="py-20">
          <Singleblogskeleton />
        </div>
      </Padding>
    );
  }

  if (error || !blogData) {
    return (
      <Padding>
        <div className="py-20">
          <div className="text-white">Failed to load blog content.</div>
        </div>
      </Padding>
    );
  }

  return (
    <div className="py-20">
      <Padding
        className="font-Circular text-white font-medium text-[0.85rem] flex flex-col"
      >
        <div className="text-[#FFFFFF] font-Neue font-semibold text-[2rem] leading-[2.6rem] lg:text-[2.5rem] lg:leading-[3.1rem] w-[95%] md:max-w-[480px] lg:max-w-[580px]">
          {blogData?.heading || "Untitled"}
        </div>
        <div className="py-8 flex font-Circular justify-between md:py-6">
          <div>
            <div className="text-[#AFAFAF]">Author</div>
            <div>{author}</div>
          </div>
          <div className="flex gap-6 md:gap-10 lg:gap-14">
            <div>
              <div className="text-[#AFAFAF]">Category</div>
              <div>{category}</div>
            </div>
            <div>
              <div className="text-[#AFAFAF]">Date</div>
              <div>{blogData?.uploaddate || "No date"}</div>
            </div>
          </div>
        </div>
        <div className="py-5">
          {thumnailurl && (
            <Image
              src={`https://blog.vitasenseai.com${thumnailurl}`}
              className="h-[20rem] md:h-[25rem] lg:h-[30rem] xl:h-[35rem] object-cover w-full"
              width={10000}
              height={1000}
              alt={blogData?.heading || "Blog thumbnail"}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          )}
        </div>
        {blogData?.content && (
          <BlockRendererClient content={blogData.content} />
        )}
      </Padding>
    </div>
  );
};

export default Title;