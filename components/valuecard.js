import React from 'react'

const Valuecard = ({svg,heading,content}) => {
  return (
    <div className=' bg-[#E9F4F8] h-full flex flex-col justify-between p-6 rounded-3xl   '>
      <div className=' flex  h-full items-center justify-center py-10'>
        {svg}
      </div>
      <div className=' flex flex-col gap-2 w-full text-start'>
        <div className=' font-Neue text-[#0E3746] font-medium'>

        {heading}
        </div>
        <div className=' font-Circular text-[#5A7179] text-[14px] w-[90%]'>
            {content}
        </div>
      </div>
    </div>
  )
}

export default Valuecard
