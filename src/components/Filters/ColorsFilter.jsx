import React, { useState } from 'react'

const colorSelector = {
  Black: "#000000",
  White: "#FFFFFF",
  Purple: "#8434E1",
  Gray: "#808080",
  Grey: "#808080",
  Blue: "#0000FF",
  Red: "#FF0000",
  Orange: "#FFA500",
  Navy: "#000080",
  Yellow: "#FFD700",
  Pink: "#FFC0CB",
  Green: "#008000"
}

const ColorsFilter = ({ colors }) => {
    const [appliedColors, setAppliedColors] = useState([])
    const onClickColor = (color) => {
        setAppliedColors((prev) =>
        prev.includes(color) ? prev.filter(c => c!==color) : [...prev, color]
        )
    }
  return (
    <div className="my-4">
      <p className="text-sm font-medium mb-3 tracking-wide">COLORS</p>

      <div className="flex flex-wrap gap-4 justify-center">
        {colors?.map((color) => (
          <div
            key={color}
            onClick={() => onClickColor(color)}
            className="flex flex-col items-center cursor-pointer"
          >
            <div
              className={`w-10 h-10 rounded border border-gray-300 transition-transform duration-200 ${appliedColors.includes(color) ? 'scale-120' : ''} `}
              style={{
                backgroundColor: colorSelector[color]
              }}
              title={color}
            />
            <p className={`mt-1 text-xs ${appliedColors.includes(color) ? 'text-black' : 'text-gray-500'}`}>
              {color}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ColorsFilter