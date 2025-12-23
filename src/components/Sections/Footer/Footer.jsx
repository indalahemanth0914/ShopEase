import React from 'react'

import footerContent from '../../../data/content.json'

const Footer = () => {
    const currentYear = new Date().getFullYear()  
    console.log(footerContent.footer.items[0].title)
    return (
        <div className='flex flex-col bg-black text-white mt-10'>
            <div className='flex'>
                {
                    footerContent.footer.items.map((item, index) => (
                        <div key={index} className='flex flex-col font-medium py-15 px-30'>
                            <h2 className='mb-3 text-xl'>{item.title}</h2>
                            {
                            item.list?.map((it, ind) => (
                                <p className='font-extralight mb-1'>{it.label}</p>
                            )) 
                            }
                        </div>    
                    ))
                }
            
            </div>
            <div className='flex justify-center'>
                <p className='font-extralight'>Copyright © {currentYear} ShopEase</p>
            </div>
        </div>
    

  )
}

export default Footer