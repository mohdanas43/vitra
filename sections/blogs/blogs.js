"use client"
import Blogscard from '@/components/blogs'
import Padding from '@/components/padding'
import React, { useEffect, useState } from 'react'
import B1 from '../../public/images/b1.png'
import { fetchblogs } from '@/api/fetchblogs'
import Link from 'next/link'
import Blogskeleton from '@/components/blogskeleton'

const Blogs = () => {
  const [data, setData] = useState([]);  // Initialize as empty array instead of null
  const [loading, setloading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchedData = await fetchblogs(1000);
        // Check if fetchedData and its data property exist
        if (fetchedData && fetchedData.data) {
          setData(fetchedData.data);
          setloading(false);
        } else {
          setError(true);
          setloading(false);
        }
      } catch (error) {
        console.error('Failed to fetch data', error);
        setError(true);
        setloading(false);
      }
    };

    fetchData();
  }, []);

  // Common layout components
  const PageHeader = () => (
    <>
      <div className='font-Circular text-[#2BB5FF] text-[14px]'>Blogs</div>
      <div className='uppercase font-Neue font-bold text-[#0E3746] md:max-w-[400px] leading-tight tracking-tight text-[1.5rem] md:text-[3rem]'>
        The latest on VITASENSE
      </div>
    </>
  );

  if (loading) {
    return (
      <div className='py-[8rem] min-h-[100vh]'>
        <Padding>
          <PageHeader />
          <div className='grid gap-8 py-[5rem] grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
            {Array.from({ length: 20 }).map((_, index) => (
              <Blogskeleton 
                key={index}
                wfull={"w-full"} 
                heading={"Our research papers."} 
                src={B1} 
                date={"20.09.2024"} 
                author={"Akshita"} 
                subheading={"We take in carefully studied measures & train AI for the best realtime results."} 
              />
            ))}
          </div>
        </Padding>
      </div>
    )
  }

  return (
    <div className='py-[8rem] min-h-[100vh]'>
      <Padding>
        <PageHeader />
        <div className='grid gap-8 py-[5rem] grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
          {data && data.map((blog) => {
            // Safely access nested properties
            const attributes = blog?.attributes || {};
            const thumbnailUrl = attributes?.thumbnail?.data?.attributes?.url
              ? `https://blog.vitasenseai.com${attributes.thumbnail.data.attributes.url}`
              : "";
            const authorName = attributes?.author?.data?.attributes?.author || "Unknown Author";
            
            return (
              <div key={blog.id || Math.random()}>
                <Link href={`/blog?slug=${attributes.slug || ''}`} passHref>
                  <Blogscard 
                    wfull={"w-full"} 
                    heading={attributes.heading || "No Title"}
                    src={thumbnailUrl || B1} 
                    date={attributes.uploaddate || "No Date"} 
                    author={authorName}
                    subheading={"We take in carefully studied measures & train AI for the best realtime results."} 
                  />
                </Link>
              </div>
            );
          })}
        </div>
      </Padding>
    </div>
  )
}

export default Blogs