import React from 'react'
import ProductCard from './ProductCard'

const ProductsList = ({products}) => {
    console.log("Inside products", products)
  return (
    <div className='flex flex-wrap mt-10 pl-20'>
        {
            products.map((product, ind) => {
                return <ProductCard key={ind} title={product.title} description={product.description} price={product.price} productId={product.id} discount={product.discount} rating ={product.rating} thumbnail={product.thumbnail} brand={product.brand}   />
            })
        }
    </div>
  )
}

export default ProductsList