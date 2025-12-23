import React, { useState } from 'react'
import HeartIcon from '../../assets/icons/heart.svg'
import HeartGrayIcon from '../../assets/icons/heartGray.svg'

const Wishlist = () => {
    const [isHover, setIsHover] = useState(false)
    
  return (
    <img src={ isHover ? HeartIcon : HeartGrayIcon} alt="" className='w-10 h-10'
    onMouseEnter={() => setIsHover(true)}
    onMouseLeave={() => setIsHover(false)}
    />
  )
}

export default Wishlist