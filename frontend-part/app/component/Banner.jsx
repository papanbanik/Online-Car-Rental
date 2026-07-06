import React from 'react'
import Image from 'next/image'
import { assets } from '../assets/assets'

export const Banner = () => {
  return (
    <div className="mt-12 mx-4 md:mx-0 rounded-xl overflow-hidden shadow-xl 
      bg-gradient-to-r from-[#005bea] to-[#00c6fb] 
      px-8 py-10 md:px-14 md:py-12 
      flex flex-col md:flex-row items-center justify-between gap-8">

      <div className="flex flex-col items-start gap-4 text-white max-w-lg">
        <h1 className="text-3xl md:text-3xl font-bold leading-tight">
          Do You Own A <span className="text-yellow-300">Luxury Car?</span>
        </h1>

        <p className="text-white/90 text-base md:text-base leading-relaxed">
          Monetize your vehicle effortlessly by listing it on CarRental.
          We take care of inspection, driver verification, and provide a secure platform.
        </p>

        <button
          className="mt-3 px-7 py-3 rounded-full bg-white text-[#005bea]
          font-semibold shadow-md hover:scale-105 transition duration-300
          hover:bg-gray-100">
          List Your Car
        </button>
      </div>

      <div className="relative">
        <Image
          src={assets.banner_car_image}
          alt="banner-car"
          className="w-[280px] md:w-[420px] object-cover drop-shadow-2xl
          hover:scale-105 transition duration-500"
        />
      </div>

    </div>
  )
}