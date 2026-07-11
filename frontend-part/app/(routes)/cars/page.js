'use client'
import { Search } from 'lucide-react';
import { useState } from 'react';
import { Navbar } from './../../component/Navbar';
import CarCard from './../../component/CarCard';
import Title from './../../component/Title';
import { dummyCarData } from './../../assets/assets';

const Page = () => {
  const [searchItem, setSearchItem]= useState('')
  const filteredCars= dummyCarData.filter((car)=> `${car.brand}${car.model}${car.category}`.toLowerCase().
  includes(searchItem.toLowerCase()));
  return (
    <div>
      <Navbar />
      <div className='flex flex-col items-center py-24'>
        <div>
          <Title
            title='Featured Vehicles'
            subTitle='Explore our selection of premium vehicles available for your next adventure'
          />
        </div>

        {/* Search bar */}
        <div className='flex items-center border border-gray-300 rounded-full px-4 py-2 mt-6 w-full max-w-md shadow-sm'>
          <Search className='w-5 h-5 text-gray-400 mr-2' />
          <input
            type='text'
            values={searchItem}
            onChange={(e)=> setSearchItem(e.target.value)}
            placeholder='Search by make, model, or type...'
            className='w-full outline-none text-sm bg-transparent'
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 p-5">
          {filteredCars.map((car)=>(
            <CarCard key={car._id} car={car}/>
          ))}</div>
      </div>
    </div>
  )
}

export default Page