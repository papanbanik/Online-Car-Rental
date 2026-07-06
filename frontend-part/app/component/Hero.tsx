'use client'
import { useState } from 'react'
import { assets, cityList } from '../assets/assets'
import Image from 'next/image'
const Hero = () => {
  const [location, setLocation]= useState('Dhaka')
  const today= new Date().toISOString().split("T")[0];
  const [date, setDate]= useState(today)
  const [returnDate, setReturnDate]= useState(()=> new Date(Date.now()+ 3* 86400000).toISOString().split("T")[0])
  return (
    <div className='mt-15 h-screen flex flex-col items-center justify-start gap-10'>
        <h1 className='text-4xl md:text-5xl font-semibold'>Luxury cars on Rent</h1>
    <form className='flex flex-col gap-5 md:flex-row justify-center items-center rounded  md:rounded-full w-full max-w-[320px] md:max-w-[700px] px-6 py-4 bg-white'>
     <div className='flex flex-col items-start gap-1'>
       <h2 className='text-2xl font-medium pl-2'>Location</h2>
       <select value={location} onChange={(e)=> setLocation(e.target.value)} className='text-lg outline-none p-2'>
        {cityList.map((city)=> <option key={city}>{city}</option>)}
         </select>
     </div>
      <div className='flex flex-col items-start gap-2'>
      <h2 className='text-2xl font-medium pl-2'>Pick-up Date</h2>
      <input type="date" value={date} onChange={(e)=> setDate(e.target.value)} className='pl-2 outline-none'/>
     </div>
     <div className='flex flex-col items-start gap-2'>
     <h2 className='text-2xl font-medium pl-2'>Return Date</h2>
     <input type="date" value={returnDate} onChange={(e)=> setReturnDate(e.target.value)} className="pl-2 ouline-none"/>
     </div>
     <button type="submit" className='bg-blue-600 text-white cursor-pointer hover:bg-blue-500 border rounded-full px-10 py-3 text-lg font-semibold'>Search</button>
    </form>
    <Image src={assets.main_car} alt='car' className='max-h-[444px] md:max-w-[1000px]'/>
    </div>
    
  )
}
export default Hero