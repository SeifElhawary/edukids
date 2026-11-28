import HeroSection from "./HeroSection"
import About from "./About"
import Classes from "./Classes"
import { IoArrowUp } from "react-icons/io5";
import { useState } from "react";
import Courses from "./Courses";
import Category from "./Category";
import PopCourses from "./PopCourses";
function Home() {
  const handelScroll = ()=>{
    window.scrollTo({top:'0' , behavior:'smooth'})
  }
  return (
    <>
    <HeroSection/>
    <About/>
    <Classes/>
    <Courses/>
    <Category/>
    <PopCourses/>




    
    <button onClick={()=> handelScroll()} className={`fixed bottom-9 right-6 bg-yellow-400 p-4! rounded-full cursor-pointer border hover:shadow-md transition-all `}>
    <IoArrowUp color="white" size={20}/>
    </button>
    </>
  )
}

export default Home