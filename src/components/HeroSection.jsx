import Hero from '../assets/hero-img.png'
import Cloud from '../assets/banner-bg-1.png'
import BG from '../assets/bg-grid.png'
import E1 from '../assets/element-01.svg'
import E2 from '../assets/element-02.svg'
import E3 from '../assets/element-03.svg'
import E4 from '../assets/element-04.svg'
import E5 from '../assets/element-05.svg'
import E6 from '../assets/element-06.svg'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { FaStar } from "react-icons/fa6";
import { IoMdPlay } from "react-icons/io";

function HeroSection() {
    useGSAP(()=>{
        gsap.from('.ani-gsap',{
            opacity:0,
            x:-50,
            duration:0.9,
            ease:'power1.in'
        })
        gsap.from('.gsap-he',{
            opacity:0,
            x:50,
            duration:0.9,
            ease:'power1.in'
        })
    })
    const imgElements = [
        {img:E1,class:'top-35 left-5 animate-float'},
        {img:E2,class:'bottom-40 left-2 animate-drift'},
        {img:E3,class:'bottom-40 left-160 animate-spin-slow'},
        {img:E4,class:'top-50 right-160 animate-pulse-scale'},
        {img:E5,class:'bottom-40 right-30 animate-bob'},
        {img:E6,class:'top-40 right-10 animate-sway'},
    ]
  return (
    <section className='h-screen overflow-hidden relative bg-purple-700'>
        {imgElements.map((i)=>{
            return(
                <img key={i.class} src={i.img} className={`absolute w-10 lg:w-14 ${i.class}`}>
                </img>
            )
        })}
        <div className='w-[95%] lg:w-[90%]  mx-auto! mt-30! md:mt-50! lg:mt-40! flex  justify-center '>
        <div className='flex flex-col gap-3 px-4! h-100 mt-20! lg:mt-30! ani-gsap'>
       <span className='flex items-center text-white gap-1 text-xl md:text-xl lg:text-2xl'>
        <FaStar color='gold'/>
        Where Curiosity Meets Joy
       </span>
       <h2 className='text-white text-4xl md:text-4xl lg:text-6xl font-bold'>
        Discover the Magic of Learning at <span className='text-yellow-400 '>EduKids</span>
       </h2>
       <p className='text-white max-w-2xl text-lg '>Welcome to EduKids, where each day brings new opportunities for discovery and growth. Our vibrant community is dedicated to every child's journey.</p>
       <div className='flex items-center gap-6'>
        <button className='text-white rounded-full px-6! cursor-pointer border shadow-md shadow-black hover:scale-105 transition-all border-black  py-3! bg-yellow-400'>
            Explore Now
        </button>
        <div className='flex items-center gap-2 cursor-pointer group transition-all'>
        <span className='w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center group-hover:scale-102'>
            <IoMdPlay size={27}/>
        </span>
        <p className='text-white group-hover:text-yellow-400 transition-colors text-md md:text-lg font-semibold'>Watch Video</p>
        </div>
       </div>
        </div>
        <img src={Hero} alt="hero img" className='hidden w-90 lg:w-150 md:block lg:block gsap-he'/>
        </div>
        <img src={Cloud} className='absolute bottom-0 h-35 lg:h-auto w-full'/>
    </section>
  )
}

export default HeroSection