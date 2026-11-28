import { useEffect, useState } from "react";
import Logo from "./Logo";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Menu from "./Menu";
import { useLocation, useNavigate } from "react-router-dom";
import { AiOutlineMenu } from "react-icons/ai";
import { IoCloseCircleSharp } from "react-icons/io5";
function Header() {
  const navigate = useNavigate();
  const [menu, openMenu] = useState(false);
  const location = useLocation();
  useGSAP(() => {
    gsap.from(".nav-bar", {
      y: -40,
      opacity: 0,
      duration: 0.9,
      ease: "back.inOut",
    });
  });
  useEffect(()=>{
    openMenu(false)
  },[location])
  return (
    <header className="fixed h-27 top-5 lg:top-9 inset-x-0 w-full flex  items-center justify-center z-1001 ">
      <div className="px-7! nav-bar w-full bg-white  md:w-[93%] lg:w-[90%] rounded-full  shadow-md shadow-black h-full flex items-center justify-between border-card">
        <Logo className="w-35 lg:w-45 shrink-0" />
        <div className="hidden lg:block">
          <Menu />
        </div>
        <button
          onClick={() => navigate("/about")}
          className="rounded-full px-7! hidden lg:block cursor-pointer py-3! bg-primary-2 text-white border-2 border-black hover:shadow-md shadow-black transition-all duration-300 font-semibold"
        >
          Admission Now
        </button>
        <button onClick={() => openMenu((prev) => !prev)} className="lg:hidden cursor-pointer">
          {menu ? (
            <IoCloseCircleSharp size={25} />
          ) : (
            <AiOutlineMenu size={25} />
          )}
        </button>
      </div>
      <div
        className={`w-[95%] mx-auto! px-4! py-5! border border-black rounded-lg shadow-lg lg:hidden transition-opacity absolute top-[104%] inset-x-0 duration-300 bg-white z-30 ${
          menu
            ? " block opacity-100"
            : "hidden opacity-0"
        }`}
      >
        <Menu isMobile={true} />
         <button
          onClick={() => navigate("/about")}
          className=" rounded-full mt-3! px-7! w-[97%] cursor-pointer py-3! bg-primary-2 text-white border-2 border-black hover:shadow-md shadow-black transition-all duration-300 font-semibold"
        >
          Admission Now
        </button>
      </div>
    </header>
  );
}

export default Header;
