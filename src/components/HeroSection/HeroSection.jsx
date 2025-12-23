import React from 'react'

import HeroImg from '../../assets/img/hero-img.png'

const HeroSection = () => {
  return (
    <div className='relative flex items-center bg-cover flex-start bg-center text-left h-svh w-full' style={{backgroundImage: `url(${HeroImg})`}}>
        <div className='absolute top-50 right-0 bottom-0 left-30'>
            <main className='px-10 lg:px-24 z-10'>
                <div className='text-left '>
                    <h2 className='text-4xl text-white font-light'>Tshirt / Tops</h2>
                </div>
                <p className='my-10 text-8xl text-white text-wrap'>
                    Summer 
                    Value Pack
                </p>
                <p className='mt-20 text-4xl text-white text-wrap'>
                    cool / colorful / comfy
                </p>

                <button className='mt-15 border rounded-2xl bg-white  hover:bg-orange-300 text-orange-300 hover:text-white text-center py-5 px-30 text-2xl'>
                    Shop Now
                </button>

            </main>

        </div>
    </div>
  )
}

export default HeroSection