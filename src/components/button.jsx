import React from 'react'

const Button = ({content, className, icon}) => {
  return (
    
       <button className={`rounded-4xl  w-[10rem] text-center ${className}`}>{content}{icon && icon}</button>
 
  )
}

export default Button
