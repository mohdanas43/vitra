import Button1 from '@/components/button1'
import Padding from '@/components/padding'
import React from 'react'
import P1 from '../../public/images/p1.png'
import Image from 'next/image'

const Pack = () => {
  return (
    <div className=' relative  bg-[#030B0E]'>
        <Image className=' absolute h-[400px] w-[400px] md:w-[600px] right-0 bottom-0' src={P1}/>
           <Padding className={" relative z-10 flex flex-col py-[5rem] pb-[15rem] gap-6 "}>
                <div className=' uppercase font-Neue font-bold text-[#FFFFFF]  md:max-w-[600px] leading-tight tracking-tight text-[1.5rem] md:text-[2.5rem]' >
                    Crafting your perfect  multivitamins packs.
                </div>
               <Button1 text={"Get Recommendations"} className={" bg-[#019FF3] text-white"}/>
            </Padding>
    </div>
  )
}

export default Pack
