import React, { useState } from 'react'

import ProfileIcon from '../../assets/icons/profile.svg'
import ProfileGrayIcon from '../../assets/icons/profileGray.svg'


const AccountIcon = () => {
    const [isHover, setIsHover] = useState(false)
  return (
    <img src={ isHover ? ProfileIcon : ProfileGrayIcon} alt="" className='w-10 h-10' onMouseEnter={() => setIsHover(true)} onMouseLeave={() => setIsHover(false)} />
  )
}

export default AccountIcon