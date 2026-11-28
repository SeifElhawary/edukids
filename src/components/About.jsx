
import AboutImg from "../assets/about.png";
import El from "../assets/title-img.svg";
import { HiAcademicCap } from "react-icons/hi2";
import { FaHeart } from "react-icons/fa";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import { useRef } from "react";
function About() {
    const refGsap = useRef(null)
    useGSAP(()=>{
        gsap.from('.img',{
            opacity:0,
            x:-50,
            duration:0.9,
            ease:'power1',
            scrollTrigger:{
                trigger:refGsap.current,
                start:'top 70%',
                toggleActions: "play none none reverse",
            }
        })
            gsap.from('.gsap',{
            opacity:0,
            x:50,
            duration:0.9,
            ease:'power1',
            scrollTrigger:{
                trigger:refGsap.current,
                start:'top 60%',
                toggleActions: "play none none reverse",
            }
        })
        
    })
  return (
    <section ref={refGsap} className="h-auto overflow-hidden">
      <div className="h-[90%] flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-5 w-[95%] lg:w-[90%] mx-auto!">
        <img  src={AboutImg} alt="About img" className="w-80 lg:w-140 img" />
        <div className="flex flex-col gap-3 pb-10! lg:pb-0! h-auto gsap">
          <span className="flex items-center gap-1.5 text-purple-600 font-semibold">
            <img src={El} />
            About Us
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold lg:max-w-150">Discover Our Mission for EduKids Academy</h2>
          <p className="text-gray-400 text-lg max-w-150">Welcome to EduKids, where education meets inspiration, and every child's journey is a story of growth and discovery.</p>
          <div className="flex items-center gap-1.5">
            <span className="w-12 h-12 rounded-full bg-purple-400 flex items-center justify-center">
                <HiAcademicCap size={29} color="white"/>
            </span>
            <div>
                <h3 className="font-bold text-lg">
                    Our Mission
                </h3>
                <p className="max-w-130 lg:max-w-152 text-gray-400">
                    At EduKids our mission is to cultivate an environment where curiosity is sparked, creativity flourishes, and every child develops a lifelong love of learning.
                </p>
            </div>
        </div>
          <div className="flex items-center gap-1.5">
            <span className="w-12 h-12 rounded-full bg-red-400 flex items-center justify-center">
                <FaHeart size={27} color="white"/>
            </span>
            <div>
                <h3 className="font-bold text-lg">
                  Our Commitment
                </h3>
                <p className="max-w-130 lg:max-w-152 text-gray-400">
                   As we embark on the journey of education together, we remain committed to providing a safe, nurturing, and engaging learning experience for every student.
                </p>
            </div>
        </div>
        <button className="text-bold text-white px-4! py-3! rounded-full bg-purple-600 cursor-pointer transition-all hover:scale-102 shadow shadow-black border border-black">
                About More
            </button>
      </div>
      </div>
    </section>
  );
}

export default About;
