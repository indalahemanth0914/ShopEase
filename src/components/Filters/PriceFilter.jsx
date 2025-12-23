import React, { useState } from 'react'
import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import './PriceFilter.css'

const PriceFilter = () => {
    const [range, setRange] = useState({
        min: 10,
        max: 250
    });
  return (
    <div>
        <p className='text-[16px] text-black my-3'>PRICE</p>
        <RangeSlider className={'custom-range-slider'}  min={0} max={400} defaultValue={[range.min, range.max]}
        onInput={(values) => setRange({
            min: values[0],
            max: values[1]
        })} 
        />
        <div className='flex justify-between mt-5'>
            <input type='number' value={range.min} className='py-3 px-6 rounded border w-25' placeholder='min'/>
            <input type='number' value={range.max} className='py-3 px-6 rounded border w-25' placeholder='max'/>
        </div>
    </div>
    
  ) 
}

export default PriceFilter