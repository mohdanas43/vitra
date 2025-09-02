import Button from '@/components/button'
import Padding from '@/components/padding'
import { VelocityScroll } from '@/components/scrollvelocity'
import Image from 'next/image'
import React from 'react'
import F1 from '../../public/images/f1.png'
import F2 from '../../public/images/f2.png'
import F3 from '../../public/images/f3.png'
import F4 from '../../public/images/f4.png'
import F5 from '../../public/images/f5.png'
import Marquee from '@/components/marquee'

const Focus = () => {
    return (
        <div className='  py-20 md:py-32 xl:py-40  relative bg-[#06171D]'>
             <div className='  uppercase px-[1rem] md:px-[2rem] xl:px-[2.5rem]  w-full font-Circular absolute top-0 text-[10px] md:text-[12px] lg:text-[14px] pt-2 flex  justify-between text-[#E5EFF3]'>
                    <div>Personalized</div>
                    <div>Vitamin</div>
                    <div>blend</div>
                    <div>powered by</div>
                    <div>AI insights</div>





                </div>
            <Padding>


               
                <div className=' text-center gap-4 pb-20 flex flex-col items-center'>

                    <div className=' uppercase font-Neue font-bold text-[#FFFFFF] max-w-[300px]  md:max-w-[600px] leading-tight tracking-tight text-[1.5rem] md:text-[3rem]' >
                        Allowing you to focus
                        ON YOUR HEALTH
                    </div>
                    <div className=' font-Circular text-[#E5EFF3] font-light text-[0.9rem] max-w-[300px]'>
                        We take in carefully studied measures & train AI for the best realtime results.
                    </div>

                </div>

            </Padding>
            <div className=' flex flex-col gap-10'>


                <VelocityScroll
                    default_velocity={-1.5}
                    text={

                        <div className=' flex gap-10'>

                            <Button text={"General Adult Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F1} />
                            <Button text={"Women's Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Button text={"Men's Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F1} />


                            <Button text={"General Adult Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F1} />
                            <Button text={"Women's Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Button text={"Men's Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F1} />

                            <Button text={"General Adult Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F1} />
                            <Button text={"Women's Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Button text={"Men's Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F1} />

                        </div>


                    }
                />
                <VelocityScroll
                    default_velocity={1.5}
                    text={

                        <div className=' flex gap-10'>

                            <Button text={"General Adult Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F1} />
                            <Button text={"Prenatal Vitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F2} />

                            <Button text={"Postnatal Vitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />



                            <Button text={"50+ / Senior Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />

                            <Button text={"General Adult Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Button text={"General Adult Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F3} />
                            <Button text={"Prenatal Vitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F1} />

                            <Button text={"Postnatal Vitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />



                            <Button text={"50+ / Senior Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />

                            <Button text={"General Adult Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Button text={"General Adult Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F2} />
                            <Button text={"Prenatal Vitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F3} />

                            <Button text={"Postnatal Vitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />



                            <Button text={"50+ / Senior Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />

                            <Button text={"General Adult Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Button text={"General Adult Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F2} />
                            <Button text={"Prenatal Vitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F3} />

                            <Button text={"Postnatal Vitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />



                            <Button text={"50+ / Senior Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />

                            <Button text={"General Adult Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />

                        </div>


                    }
                />
                <VelocityScroll
                    default_velocity={1.5}
                    text={

                        <div className=' flex gap-10'>

                            <Button text={"Teen Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F4} />
                            <Button text={"Children's Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />

                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F5} />
                            <Button text={"Teen Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F4} />
                            <Button text={"Children's Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />

                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F5} />

                            <Button text={"Teen Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F4} />
                            <Button text={"Children's Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />

                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F5} />

                            <Button text={"Teen Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F4} />
                            <Button text={"Children's Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />

                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F5} />

                            <Button text={"Teen Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />
                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F4} />
                            <Button text={"Children's Multivitamins"} className={" h-[70px] text-white px-5 bg-[#0C2730]"} />

                            <Image className=' rounded-full  h-[70px] object-cover w-[300px]' src={F5} />



                        </div>


                    }
                />
            </div>

        </div>
    )
}

export default Focus
