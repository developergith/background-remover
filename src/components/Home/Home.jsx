import React from 'react'
import Header from '../Header/Header'
import BgSlider from '../BgSlider/BgSlider'
import Pricing from '../Pricing/Pricing'
import Testimonials from '../Testimonials/Testimonials'
import Hero from '../Hero/Hero'
import TryNow from '../TryNow/Trynow'
import Footer from '../Footer/Footer'

const Home = () => {
  return (
    <div>
        {/*Hero Section */}
        <Header/>

        <BgSlider/>

        <Hero/>

        <Pricing/>

        <Testimonials/>

        <TryNow/>
    </div>
  )
}

export default Home