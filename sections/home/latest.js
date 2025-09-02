"use client"

import Padding from '@/components/padding'
import React, { useEffect, useState } from 'react'
import B1 from '../../public/images/b1.png'
import useDraggableScroll from '@/components/draggablescroll'
import Scrollbar from '@/components/scrollbar'
import Blogscard from '@/components/blogs'
import { fetchblogs } from '@/api/fetchblogs'
import Blogskeleton from '@/components/blogskeleton'
import Link from 'next/link'

const Latest = () => {
    const {
        scrollContainerRef,
        onMouseDown,
        onMouseLeave,
        onMouseUp,
        onMouseMove,
        dragged,
    } = useDraggableScroll();
    const [data, setData] = useState(null);
    const [loading, setloading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const fetchedData = await fetchblogs(1000);

                setData(fetchedData.data);
                if (fetchedData) {
                    setloading(false);
                }
            } catch (error) {
                console.error('Failed to fetch data', error);
            }
        };

        fetchData();
    }, []);
    return (
        <div className=' py-20  pt-32'>
            <Padding>


                <div className=' uppercase font-Neue font-bold text-[#0E3746]  md:max-w-[600px] leading-tight tracking-tight text-[1.5rem] md:text-[3rem]' >
                    The latest on VITASENSE
                </div>
            </Padding>
            <div
                ref={scrollContainerRef}
                onMouseDown={onMouseDown}
                onMouseLeave={onMouseLeave}
                onMouseUp={onMouseUp}
                onMouseMove={onMouseMove}
                className="  w-full py-10 overflow-hidden overflow-x-scroll "
            >
                <div className='px-[1rem] md:px-[2rem] flex  gap-4 w-max xl:px-[2.5rem] '>
                    {loading ? Array.from({ length: 20 }).map((_, index) => (
                        <Blogskeleton wfull={"w-full"} heading={"Our research papers."} src={B1} date={"20.09.2024"} author={"Akshita"} subheading={"We take in carefully studied measures & train AI for the best realtime results."} />

                    )) :
                        data.map((blog) => (
                            <div key={blog.id}>
                                {console.log("Blog ID:", blog.id)} {/* Log the blog ID */}
                                <Link href={`/blog?slug=${blog.attributes.slug}`} passHref>
                                    <Blogscard  heading={blog?.attributes?.heading} src={blog?.attributes?.thumbnail?.data?.attributes?.url
                                        ? `https://blog.vitasenseai.com` +
                                        blog?.attributes?.thumbnail?.data?.attributes.url
                                        : ""} date={blog?.attributes?.uploaddate} author={blog?.attributes?.author?.data?.attributes?.author} subheading={"We take in carefully studied measures & train AI for the best realtime results."} />

                                </Link>
                            </div>
                        ))
                    }

                </div>
            </div>
            <div className=' w-full  flex justify-center '>
                <Scrollbar container1={scrollContainerRef} />
            </div>
        </div>
    )
}

export default Latest
