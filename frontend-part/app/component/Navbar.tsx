'use client'
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { assets, usermenuLinks } from '../assets/assets';
import { useRouter } from 'next/navigation';
interface NavbarProps{
    setShowLogin: (value: boolean) => void;
}
export const Navbar = ({setShowLogin}: NavbarProps) => {
    const [sidebar, setSidebar]= useState(false)
    const router= useRouter()
  return (
    <nav className="flex items-center justify-between max-sm:flex-col px-5 sm:px-8 py-4 sm:py-5 shadow relative">

      <Link href="/">
        <Image
          src={assets.logo}
          alt="Logo"
          width={120}
          height={40}
        />
      </Link>
      {!sidebar &&
       (<div className="hidden md:flex justify-center pl-45 gap-6 font-semibold text-xl">
        {usermenuLinks.map((link, index) => (
          <Link key={index} href={link.path} className="font-semibold hover:underline transition duration-300">{link.name}</Link>))}
        </div>)}
        
      <div
        className={`fixed top-0 right-0 h-full w-full bg-slate-300 p-5 font-semibold text-xl z-50
        transform transition-transform duration-300 ease-in-out
        ${sidebar ? "translate-x-0" : "translate-x-full"}`}>
       <button onClick={()=> setSidebar(false)}><Image src={assets.close_icon} alt="close-menu" width={24} height={24} className=' rounded cursor-pointer '/>
       </button>  
       <div className='flex flex-col items-start gap-6 text-black mt-10 '>{usermenuLinks.map((link,index)=>(<Link key={index} href={link.path} className='hover:underline'>{link.name}</Link>))}
       <button onClick={()=> router.push('/owner')} className='cursor-pointer'>Dashboard</button>
       <button onClick={()=> setShowLogin(true)} className=' rounded-lg px-3 py-2 bg-blue-500 hover:bg-blue-600 cursor-pointer font-semibold text-xl text-white'>Login</button>
       </div>
       </div>
      
    <button onClick={()=> setSidebar(true)} className='md:hidden cursor-pointer'>
        <Image src={assets.menu_icon} alt="menu" width={24} height={24}/>
    </button> 
   
    <div className='hidden md:flex gap-4'>
        <div className='flex gap-4 md:pl-2 '>
          <button onClick={()=> router.push('/owner')} className='font-semibold text-lg cursor-pointer'>Dashboard</button>
          <button onClick={()=> setShowLogin(true)}  className='border rounded-lg px-3 py-2 bg-blue-500 hover:bg-blue-600 cursor-pointer font-semibold text-xl  text-white'>Login</button>
      </div> 
    <div className='hidden lg:flex gap-0 rounded-full border max-w-56 px-3 '>
      <input type="text" className='py-1.5 w-full bg-transparent outline-none placeholder-gray-500' placeholder='Search Products'/>
      <Image src={assets.search_icon} alt='search'/>
    </div>
    </div>
   
    </nav>
  );
};