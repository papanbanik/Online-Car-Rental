'use client'
import { dummyCarData, assets } from '../assets/assets'
import Image from 'next/image'
import { useRouter } from 'next/navigation';
 const CarCard = () => {
    const currency = process.env.NEXT_PUBLIC_CURRENCY
    const router= useRouter()
  return (
    
    <div>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 p-5'>
      {dummyCarData.slice(0,3).map((car,index) => (
        <div
         onClick={()=> router.push(`/car-details/${car._id}`)}
          key={index}
          className='group rounded-xl overflow-hidden shadow-lg hover:-translate-y-1 transition-all duration-500 cursor-pointer'>
          <div className='relative h-48 overflow-hidden'>
            <Image
              src={car.image}
              alt='car-image'
              className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'/>
            {car.isAvaliable && ( <p className='absolute top-4 left-4 text-white bg-blue-500 text-xs px-2.5 py-1 rounded-full'>Available Now</p>)}
            <div className='absolute bottom-4 right-4 bg-black rounded-full px-3 py-2 text-white'>
              <span>{currency}{car.pricePerDay}</span>
              <span>/ day</span>
            </div>
          </div>
          <div className='pl-4 sm:pl-5 sm:pt-4'>
            <h3 className='text-lg font-semibold'>
              {car.brand} {car.model}
            </h3>
            <p>{car.category} . {car.year}</p>
          </div>
          <div className='mt-0 p-6 grid grid-cols-2 gap-2 items-center text-gray-600'>
            <div className='flex items-center gap-2 text-sm text-muted-foreground'>
              <Image src={assets.users_icon} alt='user-icon' className='h-4 ml-1'/>
              <span>{car.seating_capacity}</span>
            </div>
             <div className='flex items-center gap-2 text-sm text-muted-foreground'>
              <Image src={assets.fuel_icon} alt='user-icon' className='h-4 '/>
              <span>{car.fuel_type}</span>
            </div>
             <div className='flex items-center gap-0 text-sm'>
              <Image src={assets.carIcon} alt='user-icon' className='h-4 mr-2'/>
              <span>{car.transmission}</span>
            </div>
             <div className='flex items-center gap-2 text-sm'>
              <Image src={assets.location_icon} alt='user-icon' className='h-4'/>
              <span>{car.location}</span>
            </div>
          </div>
         </div>
         ))}
      </div>
    </div>
  )
}
export default CarCard