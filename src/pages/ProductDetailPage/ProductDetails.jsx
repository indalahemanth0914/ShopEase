import React, { useState } from 'react'
import { useLoaderData } from 'react-router-dom'

const ProductDetails = () => {
  const product = useLoaderData()
  const [selectedImage, setSelectedImage] = useState(0)

  if (!product) return null

  return (
    <div className='flex p-10 gap-20 w-full'>
        <div className='w-1/2'>
            <div className='flex gap-10'>
                <div className='flex flex-col mx-10 items-center justify-center w-1/3'>
                    {
                        product.images.map((image) => {
                            return (
                                <div className='w-30 my-3 '>
                                    <img className='rounded' src={image} alt="" />
                                </div>
                            )
                        })
                    }
                </div>
                <div className='border overflow-hidden !w-[100px] !h-[100px]'>
                    <img className='w-full h-full object-cover' src={product.images[2]} alt="" />
                </div>  
            </div>
        </div>
        <div className='w-1/2'>
                    <p>Product Details</p>
        </div>

    </div>
  )
}

export default ProductDetails