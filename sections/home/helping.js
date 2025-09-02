import Padding from '@/components/padding'
import Image from 'next/image'
import React from 'react'
import F6 from '../../public/images/f6.png'
import F7 from '../../public/images/f7.png'
import Ai from '@/public/icons/ai'
import Aipng from "../../public/images/a1.png"
const Helping = () => {
    return (
        <div className=' lg:py-20'>
            <Padding>
                <div className=' text-center gap-1 py-20 flex flex-col items-center'>
                    <div className=' font-Circular text-[#67757A] text-[14px]'>How it works</div>

                    <div className=' uppercase font-Neue font-bold text-[#0E3746] max-w-[300px]  md:max-w-[600px] leading-tight tracking-tight text-[1.5rem] md:text-[3rem]' >
                        We're helping create operational efficiency everywhere
                    </div>
                    <div className=' w-full flex flex-col md:grid grid-cols-2 grid-rows-2 lg:w-[900px]  gap-4 py-20'>
                        <div className=' w-full overflow-hidden flex flex-col justify-between md:row-span-2 pt-[5rem] pb-[2rem] rounded-3xl  bg-[#E9F4F8]'>
                            <div className=' w-[100%]  h-full items-center flex justify-end'>
                                <div className=' w-[70%] md:w-[90%]'>

                                    <Ai />
                                </div>
                            </div>
                            <div className=' space-y-2 pt-6 w-full px-6 text-start'>
                                <div className=' font-Neue  font-medium text-[#28657A]'>Smart Data Insights</div>
                                <div className=' font-Circular text-[#6E929F] text-[14px]'>AI securely analyzes anonymous data on your body, lifestyle, and diet to understand your nutritional needs.</div>
                            </div>
                        </div>
                        <div className=' w-full overflow-hidden p-6 pb-[2rem] md:h-full rounded-3xl  bg-[#E9F4F8]'>
                            <div className=' w-[100%]  flex justify-end'>
                                <div className=' rounded-3xl w-[100%] bg-white   p-4'>
                                    <div className=' font-Circular font-bold text-center text-[#0E3746]'>Daily Intake</div>
                                    <div className=' flex flex-col gap-4 w-[90%] mx-auto'>
                                        <div className=' flex flex-col gap-2'>
                                            <div className=' font-Circular text-[12px] text-[#35788F] flex justify-between'>
                                                <div>Protein</div>
                                                <div>120 gms</div>
                                            </div>
                                            <div className=' rounded-2xl h-1 bg-[#e9f4f8]'>
                                                <div className=' h-1 bg-[#608B9A] w-[40%] rounded-2xl '>

                                                </div>
                                            </div>
                                        </div>
                                        <div className=' flex flex-col gap-2'>
                                            <div className=' font-Circular text-[12px] text-[#35788F] flex justify-between'>
                                                <div>Carbohydrates</div>
                                                <div>225 gms</div>
                                            </div>
                                            <div className=' rounded-2xl h-1 bg-[#e9f4f8]'>
                                                <div className=' h-1 bg-[#608B9A] w-[70%] rounded-2xl '>

                                                </div>
                                            </div>
                                        </div>
                                        <div className=' flex flex-col gap-2'>
                                            <div className=' font-Circular text-[12px] text-[#35788F] flex justify-between'>
                                                <div>Fat</div>
                                                <div>25%</div>
                                            </div>
                                            <div className=' rounded-2xl h-1 bg-[#e9f4f8]'>
                                                <div className=' h-1 bg-[#608B9A] w-[25%] rounded-2xl '>

                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className=' space-y-2 pt-6 w-full text-start'>
                                <div className=' font-Neue  font-medium text-[#28657A]'>Tailored Nutrition Plans</div>
                                <div className=' font-Circular text-[#6E929F] text-[14px]'>Creates personalized daily nutrition recommendations based on your unique factors and goals.</div>
                            </div>
                        </div>
                        <div className=' w-full max-w-full relative flex flex-col justify-end p-6 overflow-hidden h-[15rem]  md:h-full rounded-3xl  bg-[#E9F4F8]'>
                            <Image className=' absolute  h-full  w-auto -right-[20%] top-0' src={Aipng} />


                            <div className=' space-y-2 w-full text-start'>
                                <div className=' font-Neue  font-medium text-[#28657A]'>Expert-Driven AI</div>
                                <div className=' font-Circular text-[#6E929F] w-[80%] text-[12px]'>Delivers science-based guidance, powered by knowledge from leading nutrition experts.</div>
                            </div>
                        </div>
                    </div>

                </div>
                <div className='  gap-1 pb-20 lg:py-20  md:flex justify-between xl:grid grid-cols-2'>
                    <div className=' font-Circular text-[#67757A] min-w-max text-[14px] pb-4 md:pb-0 md:text-[16px]'>Who We Are?</div>
                    <div className=' flex flex-col gap-4'>

                        <div className=' uppercase font-Neue font-bold text-[#0E3746] max-w-[300px]  md:max-w-[500px] lg:max-w-[600px] lg:text-[3rem] leading-tight tracking-tight text-[1.5rem] md:text-[2.5rem]' >
                        personal health through the power of artificial intelligence.
                        </div>
                        <div className=' font-Circular text-[#979797] font-light text-[0.9rem] max-w-[350px] md:max-w-[500px] lg:max-w-[600px]'>
                        we're more than just a vitamin company. We're a team of health enthusiasts, data scientists, and nutritionists united by a singular vision We're on a mission to empower individuals to take control of their health through personalized, science-backed nutrition. By leveraging cutting-edge AI technology, we aim to make optimal health accessible, understandable, and achievable for everyone.
                        </div>
                    </div>


                </div>
                <div className=' lg:grid grid-cols-2 space-y-4 lg:space-y-0 lg:gap-4'>
                    <Image className=' h-full w-full object-cover' src={F6} />
                    <Image className=' h-full w-full object-cover' src={F7} />
                </div>
            </Padding>
        </div>
    )
}

export default Helping
