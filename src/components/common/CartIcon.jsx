import React, { useState } from 'react'

import cartIcon from '../../assets/icons/cart.svg'
import cartGrayIcon from '../../assets/icons/cartGray.svg'


const CartIcon = () => {
  const [isHover, setIsHover] = useState(false)
  return (
    <img src={
      isHover? cartIcon : cartGrayIcon } alt="" className='w-10 h-10' 
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      />
  )
}

export default CartIcon