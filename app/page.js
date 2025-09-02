import Faq from '@/sections/home/faq'
import Focus from '@/sections/home/focus'
import Helping from '@/sections/home/helping'
import Hero from '@/sections/home/hero'
import Latest from '@/sections/home/latest'
import Pack from '@/sections/home/pack'
import React from 'react'

const Page = () => {
  return (
    <div>
      <Hero/>
      <Focus/>
      <Helping/>
      <Latest/>
      <Faq/>
      <Pack/>
    </div>
  )
}

export default Page
