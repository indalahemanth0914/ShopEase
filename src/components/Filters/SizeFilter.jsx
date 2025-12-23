import React, { useState } from 'react'

const SizeFilter = ({sizes}) => {
    const [selectedSizes, setSelectedSizes] = useState([])

    const onClickSize = (item) => {
        setSelectedSizes((prev) => 
            prev.includes(item) ? prev.filter(p => p !== item) : [...prev, item]
        )
    }
  return (
    <div>
        <p className='text-[16px] text-black my-3'>PRICE</p>
        <div className='flex flex-wrap'>
            {
                sizes.map((size, ind) => {
                    return (
                        <div className={`flex w-8 h-3 rounded border p-6 m-1 items-center justify-center cursor-pointer ${selectedSizes.includes(size) ? 'bg-black' : 'bg-white'}`} onClick={() => onClickSize(size)}>
                            <p className={`${selectedSizes.includes(size) ? 'text-white' : 'text-black'}`}>{size}</p>
                        </div>    
                    )
                })
            }

        </div>
    </div>
  )
}

export default SizeFilter