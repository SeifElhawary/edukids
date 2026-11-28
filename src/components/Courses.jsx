import Cloud from "../assets/banner-bg-2.png";
import El from "../assets/title-img.svg";
import { CourseData } from "./ProgramesDATA";
import { FaCheck } from "react-icons/fa";
function Courses() {
  return (
    <section className="h-auto bg-pink-200 pb-7! overflow-hidden!">
      <img src={Cloud} />
      <div className="flex flex-col items-center justify-center w-[95%] lg:w-[90%] mx-auto!">
        <span className="flex items-center gap-1.5 text-purple-600 font-semibold">
          <img src={El} />
          Courses
        </span>
        <h2 className="text-2xl lg:text-5xl font-bold mb-2.5!">
            Kids Courses at EduKids
        </h2>
        <p className="text-gray-600 text-md lg:text-lg text-center">
            Discover the exciting and enriching courses tailored for young minds at EduKids.
        </p>
        <div className="flex items-center flex-wrap gap-2 mt-10! justify-center">
        {CourseData.map((item)=>{
            return(
                <div key={item.id} className={`card w-80 lg:w-100 h-150 lg:h-auto ${item.bg} rounded-xl px-2! py-3! text-white flex flex-col gap-4 transition-all duration-300 group hover:translate-y-4`}>
                    <img src={item.image} className="rounded-full transition-all duration-300 group-hover:scale-102 "/>
                    <span className="text-yellow-400 text-center">
                        {item.badge}
                    </span>
                    <h2 className="text-xl lg:text-2xl font-bold text-center">
                        {item.title}
                    </h2>
                    <p className="text-md text-gray-300 text-center">
                        {item.description}
                    </p>
                    {item.features.map((i , index)=>{
                        return(
                            <span key={index} className="flex items-center rounded-full w-full gap-2 bg-yellow-300 border border-black  py-3! text-black text-bold justify-center">
                                <FaCheck/>
                                {i}
                            </span>
                        )
                    })}
                </div>
            )
        })}
        </div>
      </div>
    </section>
  );
}

export default Courses;
