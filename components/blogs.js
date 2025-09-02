import Author from '@/public/icons/author'
import Date from '@/public/icons/date'
import clsx from 'clsx'
import Image from 'next/image'
import React from 'react'

const Blogscard = ({ src, heading, subheading, date, author, wfull }) => {
    return (
        <div className={clsx(' bg-[#E9F4F8] p-3 rounded-3xl ', wfull || "w-[300px]")}>
            <Image width={500} height={500} className='w-full  h-[20rem] object-cover rounded-xl' src={src} />
            <div className=' flex p-1 pb-0 flex-col gap-1'>

                <div className=' text-[#0E3746] font-Neue font-medium line-clamp-1 text-[1.2rem]'>{heading}</div>
         
                <div className=' font-Circular pt-1 text-[12px]  gap-8 text-[#5A7179] flex'>
                    <div className=' flex gap-1'>
                        <Date />{date}
                    </div>
                    <div className=' flex gap-1'>
                        <Author />{author}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Blogscard
