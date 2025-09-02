"use client"
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import Herolg from '../../public/images/herolg.png'
import Heromd from '../../public/images/heromd.png'
import Hero1 from '../../public/images/hero.png'
import H1 from '../../public/images/h1.png'
import H2 from '../../public/images/h2.png'
import { motion } from 'framer-motion'
import H3 from '../../public/images/h3.png'
import H4 from '../../public/images/h4.png'
import H5 from '../../public/images/h5.png'
import Padding from '@/components/padding'
import Marquee from '@/components/marquee'
import Button1 from '@/components/button1'
const Hero = () => {
  const [number, setNumber] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setNumber((prevNumber) => {
        if (prevNumber === 3) {
          return 1;
        }
        return prevNumber + 1;
      });
    }, 900);

    return () => clearInterval(interval); // Cleanup the interval on component unmount
  }, []);

  return (
    <div className='  relative w-full'>
      <Image placeholder="blur" draggable={false} className='  h-full w-full  hidden lg:block left-0 object-cover absolute top-0' src={Herolg} />
      <Image placeholder="blur" draggable={false} className='  h-full w-full hidden md:block lg:hidden  left-0 object-cover absolute top-0' src={Heromd} />
      <Image placeholder="blur" draggable={false} className='  h-full w-full  md:hidden  left-0 object-cover absolute top-0' src={Hero1} />

      <Padding className={" relative z-10 flex flex-col gap-6 py-[8rem] md:py-[10rem]"}>
        <div className=' uppercase font-Neue font-bold text-[#FFFFFF]  md:max-w-[600px] leading-tight tracking-tight text-[1.5rem] md:text-[3rem]' >
          Your Personalized Path to Optimal Health
        </div>
        <div className=" text-[#A6E0FF] text-[2rem]  font-Helvatica font-medium tracking-tighter border-[#A6E0FF] border-[1px] rounded-xl border-dashed leading-none px-3 pb-3.5 py-3 overflow-hidden flex items-center justify-center  w-[10rem] h-[3.5rem] md:w-[10rem] md:h-[3.5rem] ">
          {number == 0 && <div>vitamins</div>}
          {number == 1 && (
            <motion.div
              className=" relative w-fit "
              style={{
                position: "relative",
              }}
              initial={{
                y: "160%",
                rotate: "20deg",
              }}
              animate={{
                y: "0%",
                rotate: "0deg",
              }}
              transition={{
                duration: 0.6,
              }}
            >
              Minerals
            </motion.div>
          )}
          {number == 2 && (
            <motion.div
              className=" relative w-fit "
              style={{
                position: "relative",
              }}
              initial={{
                y: "160%",
                rotate: "20deg",
              }}
              animate={{
                y: "0%",
                rotate: "0deg",
              }}
              transition={{
                duration: 0.6,
              }}
            >
              Protein
            </motion.div>
          )}
          {number == 3 && (
            <motion.div
              className=" relative w-fit "
              style={{
                position: "relative",
              }}
              initial={{
                y: "160%",
                rotate: "20deg",
              }}
              animate={{
                y: "0%",
                rotate: "0deg",
              }}
              transition={{
                duration: 0.6,
              }}
            >
              Vitamins
            </motion.div>
          )}
        </div>


        <div className=' font-Circular text-[#E5EFF3] font-light text-[0.9rem] max-w-[350px]'>
          Our AI analyzes your health profile to deliver personalized vitamin recommendations.
        </div>
        <Button1 text={"Get Recommendations"} className={"  md:hidden bg-[#019FF3] text-white"} />

      </Padding>
      <div className=' pb-[8rem] md:pb-[10rem]'>
        <Marquee>
          <div className=' flex gap-10'>

            <Image draggable={false} className=" h-[300px] max-h-[300px] w-auto object-contain" src={H1} />
            <Image draggable={false} className=" h-[300px] max-h-[300px] w-auto object-contain" src={H2} />
            <Image draggable={false} className=" h-[300px] max-h-[300px] w-auto object-contain" src={H3} />
            <Image draggable={false} className=" h-[300px] max-h-[300px] w-auto object-contain" src={H4} />
            <Image draggable={false} className=" h-[300px] max-h-[300px] w-auto object-contain" src={H5} />
            <Image draggable={false} className=" h-[300px] max-h-[300px] w-auto object-contain" src={H1} />
            <Image draggable={false} className=" h-[300px] max-h-[300px] w-auto object-contain" src={H3} />


          </div>
          <div className=' flex gap-10'>


            <Image draggable={false} className=" h-[300px] max-h-[300px] w-auto object-contain" src={H1} />
            <Image draggable={false} className=" h-[300px] max-h-[300px] w-auto object-contain" src={H2} />
            <Image draggable={false} className=" h-[300px] max-h-[300px] w-auto object-contain" src={H3} />
            <Image draggable={false} className=" h-[300px] max-h-[300px] w-auto object-contain" src={H4} />
            <Image draggable={false} className=" h-[300px] max-h-[300px] w-auto object-contain" src={H5} />
            <Image draggable={false} className=" h-[300px] max-h-[300px] w-auto object-contain" src={H3} />


          </div>
        </Marquee>
      </div>
    </div>
  )
}

export default Hero
