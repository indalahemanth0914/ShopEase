import React from 'react'
import HeroSection from './components/HeroSection/HeroSection'
import NewArrivals from './components/Sections/NewArrivals'
import Category from './components/Sections/Categories/Category'
import content from './data/content.json'

const Shop = () => {
  return (
    <div>
    <HeroSection />
    <NewArrivals />
    <Category title={content.pages.shop.sections[0].title} data={content.pages.shop.sections[0].data} />
    <Category title={content.pages.shop.sections[1].title} data={content.pages.shop.sections[1].data} />
    </div>
    
  )
}

export default Shop