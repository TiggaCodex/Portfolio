import React from 'react'
import Hero from './Hero'
import Services from './Services'
import Portfolio from './Portfolio'
import About from './About'
import Testimonials from './Testimonials'
import Contact from './Contact'

export default function Home(){
  return (
    <>
      <Hero />
      <Services />
      <Portfolio />
      <About />
      <Testimonials />
      <Contact />
    </>
  )
}
