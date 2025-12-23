import React, { useMemo } from 'react'
import FilterIcon from '../../components/common/FilterIcon'
import content from '../../data/content.json'
import Categories from '../../components/Filters/Categories';
import PriceFilter from '../../components/Filters/PriceFilter';
import ColorsFilter from '../../components/Filters/ColorsFilter';
import SizeFilter from '../../components/Filters/SizeFilter';
import ProductsList from './ProductsList';

const categories = content?.categories;

const products = content?.products;

const ProductListPage = ({categoryType}) => {
    const categoryContent = useMemo(() => {
        return categories?.find((category) => category.code === categoryType)
    }, [categoryType]);

    const productsAccordingToCategory = useMemo(() => {
        if (!products || !categoryContent?.id) return []
        return products.filter(
            (product) => product.category_id === categoryContent.id
        )
        }, [categoryContent.id])

        console.log(productsAccordingToCategory)

  return (
    <div className='flex'>
            <div className='w-[20%] p-4 border rounded-lg m-[20px]'>
                {/* Filters */}
                <div className='flex justify-between'>
                    <p className='text-lg font-bold text-gray-500'>Filter</p>
                    <FilterIcon />
                </div>
                <div >
                    <p className='text-[16px] text-black mt-5'>CATEGORIES</p>
                    <Categories types={categoryContent?.types} />
                    <hr />
                </div>
                <div>
                    {/* Price */}
                    <PriceFilter />
                    
                </div>
                <div className='mt-4'>
                    {/* Colours */}
                    <hr />
                    <ColorsFilter colors={categoryContent?.meta_data?.colors} />
                </div>
                <div>
                    {/* Sizes */}
                    <hr />
                    <SizeFilter sizes={categoryContent.meta_data?.sizes} />
                </div>
                
            </div>
        <div className='p-[15px]'>
            {/* Products */}
            <p className='text-black text-xl'>{categoryContent?.description}</p>
            <ProductsList products={productsAccordingToCategory} />
        </div>

    </div>
  )
}

export default ProductListPage