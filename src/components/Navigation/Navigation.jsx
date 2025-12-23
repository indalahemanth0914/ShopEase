import React from 'react'
import searchIcon from '../../assets/icons/searchIcon.svg'

import Wishlist from '../common/Wishlist'
import CartIcon from '../common/CartIcon'
import AccountIcon from '../common/AccountIcon'
import { NavLink } from 'react-router-dom'
import './Navigation.css'
 
const Navigation = () => {
  return (
    <nav className='flex items-center py-6 px-16 justify-between'>
        <div className='flex items-center'>
            {/* Logo */}
            <h2 className='text-3xl text-black font-bold'> ShopEase</h2>
        </div>
        <div className='flex flex-wrap items-center'>
            {/* Nav Items */}
            <ul className='flex gap-20 text-gray-500 text-xl'>
                <li className='hover:text-black'><NavLink to="/" className={({isActive}) => isActive ? 'active-link' : '' }>Shop</NavLink></li>
                <li className='hover:text-black'><NavLink to="/men" className={({isActive}) => isActive ? 'active-link' : '' }>Men</NavLink></li>
                <li className='hover:text-black' ><NavLink to="/womens" className={({isActive}) => isActive ? 'active-link' : '' }>Women</NavLink></li>
                <li className='hover:text-black'><NavLink to="/kids" className={({isActive}) => isActive ? 'active-link' : '' }>Kids</NavLink></li>
            </ul>
        </div>
        <div className='flex justify-center'>
            {/* Search bar */}
            <div className='border rounded-2xl flex overflow-hidden border-gray-400'>
                <button className='flex items-center justify-center px-4'>
                    <img src={searchIcon} alt='Search' className='w-6 h-6' />
                    <input type="text" className='px-4 py-2 outline-none' placeholder='Search' />
                </button>
            </div>
            
        </div>
        <div className='flex flex-wrap items-center gap-10'>
            {/* Icons */}
            <ul className='flex items-center gap-8'>
                <li><NavLink to='/wish-list'><Wishlist /></NavLink></li>
                <li><NavLink to='/cart-items'><CartIcon /></NavLink></li>
                <li><NavLink to='/account'><AccountIcon /></NavLink></li>
            </ul>
        </div>

    </nav>
  )
}

export default Navigation