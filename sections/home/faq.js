import Padding from '@/components/padding'
import React from 'react'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
  
const Faq = () => {
  const faqs = [
    {
      question: "How is my personalized plan created?",
      answer: "Our AI analyzes your responses to a comprehensive health questionnaire, considering factors like age, diet, lifestyle, and health goals. It then cross-references this information with scientific research to create your personalized plan."
    },
    {
      question: "Are the vitamins safe and tested?",
      answer: "Absolutely. We partner with reputable manufacturers and all our vitamins undergo rigorous testing for purity and potency."
    },
    {
      question: "How is my plan optimized over time?",
      answer: "Your plan is continuously optimized based on your feedback and any changes in your health status."
    },
    {
      question: "Can I take these vitamins with my current medications?",
      answer: "Yes, but it's important to consult with your healthcare provider first. Our AI takes into account many health conditions, but your doctor's guidance is crucial, especially if you're on medication."
    },
    {
      question: "What improvements can I expect?",
      answer: "You may notice improvements in energy, focus, and overall well-being. We also provide regular check-ins and assessments to track your progress objectively."
    },
    {
      question: "Do you offer options for dietary restrictions?",
      answer: "Yes, we offer a wide range of vitamins suitable for various dietary restrictions, including vegetarian and vegan options."
    }
  ];
  
  return (
    <div className=' pb-[8rem] xl:pb-[10rem]'>
      <Padding>
      <div className=' text-center gap-0 py-20 flex flex-col items-center'>

<div className=' uppercase font-Neue font-bold text-[#0E3746]  w-max leading-tight tracking-tight text-[1.5rem] md:text-[3rem]' >
Questions? 
</div>
<div className=' uppercase font-Neue font-bold text-[#0E3746] w-max leading-tight tracking-tight text-[1.5rem] md:text-[3rem]' >
Answers are here for you.
</div>

</div>
<div className=' w-full xl:w-[800px] xl:mx-auto '>
<Accordion className='flex flex-col  gap-4' type="single" collapsible>
  {faqs.map((q, index) => (
    <AccordionItem key={`item-${index+1}`} value={`item-${index+1}`}>
      <AccordionTrigger>
       {q.question}
      </AccordionTrigger>
      <AccordionContent>
      {q.answer}

      </AccordionContent>
    </AccordionItem>
  ))}
</Accordion>

</div>
      </Padding>
    </div>
  )
}

export default Faq
