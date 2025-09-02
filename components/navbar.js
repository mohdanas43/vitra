"use client"
import React, { useState } from 'react'
import Padding from './padding'
import Logo from '@/public/icons/logo'
import Button1 from './button1'
import Sidebar from './sidebar'
import Link from 'next/link'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
      setIsOpen(!isOpen);
    };
  return (
    <>
    <div className=' fixed top-0 w-full   bg-[#030B0E50]  backdrop-blur-sm py-2 z-[50] '>
      <Padding className={" flex justify-between  items-center "}>
        <Link href={"/"}>
        
        <Logo/>
        </Link>
        <div className=' flex gap-4 font-Circular text-[#DAE1E3] text-[14px] items-center'>
            <Link href={"/about"} className=' hidden md:block'>About us</Link>
            <Link href={"/blogs"} className=' hidden md:block'>Blog</Link>
            <Button1 text={"Get Recommendations"} className={" hidden md:block bg-[#019FF3] text-white"}/>
            <div
                    onClick={toggleMenu}
                    className=" flex md:hidden items-center gap-3 "
                  >
                    <div className="">
                      <div
                        className={`w-5 h-[2px] bg-white mb-1 transition-all duration-300 transform origin-center ${
                          isOpen ? "rotate-45 translate-y-[0.2rem]" : ""
                        } `}
                      />
                      <div
                        className={`w-5 h-[2px] bg-white text-[14px]  transition-all duration-300 transform origin-center ${
                          isOpen ? "-rotate-45 -translate-y-[0.2rem]" : ""
                        }  `}
                      />
                    </div>
                    MENU
                  </div>
        </div>
      </Padding>
    </div>
      <Sidebar hidden={!isOpen} setHidden={setIsOpen} />
    </>
  )
}

export default Navbar
