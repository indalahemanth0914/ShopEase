import React from 'react'
import SectionHeading from './SectionHeading/SectionHeading'
import Card from '../Card/Card'

import Jeans from '../../assets/img/jeans.jpg'
import Shirts from '../../assets/img/shirts.jpg'
import Tshirt from '../../assets/img/tshirts.jpeg'
import dresses from '../../assets/img/dresses.jpg'

import Carousel from 'react-multi-carousel';
import { responsive } from '../../utils/Section.constants'

import './NewArrivals.css'
const items = [
    {
        'title' : 'Jeans', 
        'imagePath': Jeans
    }, 
    {
        'title' : 'Shirts', 
        'imagePath': Shirts
    }, 
    {
        'title' : 'Tshirts', 
        'imagePath': Tshirt
    }, 
    {
        'title' : 'Dresses', 
        'imagePath': dresses
    }, 
    {
        'title' : 'Dresses', 
        'imagePath': dresses
    }, 
    {
        'title' : 'Dresses', 
        'imagePath': dresses
    }
]

const NewArrivals = () => {
    
  return (
    <>
    <SectionHeading title="New Arrivals" />
    <Carousel responsive={responsive} showDots={false} infinite={false} partialVisible={false} swipeable={true} itemClass={'react-slider-custom-item'} className='px-20'>
        {items && items?.map((item, index) => <Card key={item?.title + index} title={item.title} imagePath={item.imagePath} />)}
    </Carousel>
        
    </>
  )
}

export default NewArrivals