import React from 'react'
import Image from 'next/image'
import { assets } from '../assets/assets'
const Footer = () => {
  return (
    <div>
         <div className=' mt-30 text-sm px-6 md:px-16 lg:px-24 xl:px-32'>
            <div className='flex flex-wrap justify-between gap-0 md:gap-6'>
               
                <div className='max-w-80'>
                    <Image src={assets.logo} alt="logo" className='mb-4 h-8 md:h-9' />
                    <p className='max-w-80 mt-3'>
                        Premium car rental services with wide selection of luxury car for all dirivers need
                    </p>
                    <div className='flex items-center gap-3 mt-4'>
                       <a href="#"><Image src={assets.facebook_logo} alt='fb-logo'></Image> </a>
                       <a href="#"><Image src={assets.instragram_logo} alt='fb-logo'></Image> </a>
                       <a href="#"><Image src={assets.twitter_logo} alt='fb-logo'></Image> </a>
                       <a href="#"><Image src={assets.gmail_logo} alt='fb-logo'></Image> </a>
                    </div>
                </div>

                <div>
                    <p className='text-lg text-gray-800 font-medium'>Quick Links</p>
                    <ul className='mt-3 flex flex-col gap-2 text-sm'>
                        <li><a href="#"></a></li>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Browse Cars</a></li>
                        <li><a href="#">List Your Car</a></li>
                        <li><a href="#">About Us</a></li>
                    </ul>
                </div>

                <div>
                    <p className='text-lg text-gray-800 font-medium'>Contacts</p>
                    <ul className='mt-3 flex flex-col gap-2 text-sm'>
                        <li><a href="#">12 Mohakhali DOHS</a></li>
                        <li><a href="#">Mohakhali, Dhaka</a></li>
                        <li><a href="#">(+880)1767013058</a></li>
                        <li><a href="#">papan.cse.cu@gmail.com</a></li>
                    </ul>
                </div>

                <div className='max-w-80'>
                    <p className='text-lg font-medium text-gray-800'>STAY UPDATED</p>
                    <p className='mt-3 text-sm'>
                        Subscribe to our newsletter for inspiration and special offers.
                    </p>
                    <div className='flex items-center mt-4'>
                        <input type="text" className='bg-white rounded-l border border-gray-300 h-9 px-3 outline-none' placeholder='Your email' />
                        <button className='flex items-center justify-center bg-black h-9 w-9 aspect-square rounded-r'>
                            {/* Arrow icon */}
                            <svg className="w-4 h-4 text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" /></svg>
                        </button>
                    </div>
                </div>
            </div>
            <hr className='border-gray-300 mt-8' />
            <div className='flex flex-col md:flex-row gap-2 items-center justify-between py-5'>
                <p>© {new Date().getFullYear()} <a href="https://prebuiltui.com">PrebuiltUI</a>. All rights reserved.</p>
                <ul className='flex items-center gap-4'>
                    <li><a href="#">Privacy</a></li>
                    <li><a href="#">Terms</a></li>
                    <li><a href="#">Sitemap</a></li>
                </ul>
            </div>
        </div>
     </div>
  )
}
export default Footer