import React from 'react'
import HeroSection from '../Components/HeroSection'
import ServicesSection from '../Components/ServicesSection'
import ImaginationSection from '../Components/ImaginationSection'
import SpecialityAndProcess from '../Components/SpecialityAndProcess'
import TechStackSection from '../Components/TechStackSection'

const Home = () => {
  return (
    <div>
        <HeroSection/>
        <ServicesSection/>
        <ImaginationSection/>
        <SpecialityAndProcess/>
        <TechStackSection/>
    </div>
  )
}

export default Home