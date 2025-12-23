import React from 'react'

const Categories = ({types}) => {
  return (
    <div className='my-2'>
        {
            types?.map((type, index) => {
                return (
                    <div className='flex mt-2'>
                        <input type="checkbox" name={type?.code} className='border rounded-lg w-5 m-1 accent-black text-black' />
                        <label htmlFor={type?.code} className='text-gray-500'>{type.name}</label>
                    </div>
                )
            })
        }
    </div>
  )
}

export default Categories