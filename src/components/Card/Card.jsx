import React from 'react'
import rightArrow from '../../assets/icons/rightArrow.svg'

const Card = ({imagePath, title, description, actionArrow}) => {
    console.log(imagePath)
  return (
    <div className='flex flex-col w-50 mr-20'>
        <img src={imagePath} alt={title} className='h-72.5 w-70 bg-cover bg-center border-0 rounded hover:scale-110 cursor-pointer' />
        <div className='flex mt-4'>
            <div className='flex flex-col'>
                <p className='font-light text-[13px]'>{title}</p>
                {description && <p className='font-light text-[13px] text-gray-500'>{description}</p>}
            </div>
            {
                actionArrow && <div>
                    <button>
                        <img src={rightArrow} alt="" className='w-7 ml-4 cursor-pointer' />
                    </button>
                </div>
            }
        </div>
    </div>
  )
}

export default Card