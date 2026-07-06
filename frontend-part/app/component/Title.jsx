import React from 'react'

const Title = ({title, subTitle}) => {
  return (
    <div className='flex flex-col items-center justify-center'>
        <h1 className='font-semibold text-4xl md:text-5xl'>{title}</h1>
        <p className='text-sm md:text-xl text-gray-500/90 mt-5'>{subTitle}</p>
    </div>
  )
}
export default Title
