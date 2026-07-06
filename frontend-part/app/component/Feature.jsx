"use client";
import Image from 'next/image'
import {useRouter} from  'next/navigation'
import CarCard from './CarCard'
import {Banner} from './Banner'
import {assets} from '../assets/assets'
import Title from  './Title'
 const Feature = () => {
  const router= useRouter()
  return (

    <div className='flex flex-col items-center py-24'>
      <div>
        <Title title='Featured Vehicles' subTitle='Explore our slection of premium vehicle available for your next adbenture'/>
      </div>
     <CarCard/>
    <button onClick={()=> router.push('/cars')} className='flex items-center gap-2 rounded-md border p-2 mt-10 cursor-pointer hover:bg-gray-50'>
      Explore All cars <Image src={assets.arrow_icon} alt='arrow' className='mt-1'/></button>
    <Banner/>
    </div>
   
  )
}
export default Feature