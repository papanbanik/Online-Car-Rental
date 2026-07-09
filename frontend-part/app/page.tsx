"use client"
import { useState } from "react";
import {Navbar} from "./component/Navbar"
import { usePathname } from "next/navigation";
import Hero from './component/Hero'
import  Feature  from "./component/Feature";
import Footer from './component/Footer'
import Testimonial from './component/Testimonial';
export default function Home() {
 const [showLogin, setShowLogin]= useState(false)
 const pathname= usePathname()
 const isOwnerpath= pathname.startsWith('/owner')
 return (
    <div className="bg-[#F1F5F9]">
     {!isOwnerpath && (
      <>
    <Navbar setShowLogin={setShowLogin}/>
     <Hero/>
     <Feature/>
     <Testimonial/> 
     <Footer/>
      </>
      )}
  </div>
  );
}
