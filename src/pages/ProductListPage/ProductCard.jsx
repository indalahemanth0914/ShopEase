import React from 'react'

import heartIcon from '../../assets/icons/heart.svg'
import { Link } from 'react-router-dom'

const ProductCard = ({productId, title, description, price, discount, rating, thumbnail, brand}) => {
    console.log("Inside product card", title)
  return (
    <div className='flex flex-col hover:scale-110 w-50 mr-20 relative '>
            <Link to={`/product/${productId}`}> 
            <img src={thumbnail} alt={title} className='h-[320px] w-[280px] bg-cover bg-center border-0 rounded  cursor-pointer' />
            </Link>
            <div className="absolute top-2 right-2 w-10 h-10 rounded-full bg-red-300 flex items-center justify-center cursor-pointer">
                <img src={heartIcon} alt="wishlist" className="w-5 h-5" />
            </div>
            

            <div className='flex mt-4'>
                <div className='flex flex-col'>
                    <p className='font-light text-[14px] p-1'>{title}</p>
                    {brand && <p className='font-light text-[13px] text-gray-500'>{brand}</p>}
                </div>
                <div className='flex w-[40%] h-10 ml-2 px-3 border rounded justify-center items-center'>
                    <p>${price}</p>
                </div>
            </div>
        </div>
  )
}

export default ProductCard