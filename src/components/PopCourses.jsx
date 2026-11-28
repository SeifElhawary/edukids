import El from "../assets/title-img.svg";
import { courses } from "../data/courses";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { IoPersonCircleSharp } from "react-icons/io5";
import { GiDuration } from "react-icons/gi";
function PopCourses() {
    const slice = courses.slice(0,7);
  return (
    <section className="overflow-hidden h-auto">
      <div className="flex flex-col items-center justify-center w-[95%] lg:w-[90%] mx-auto! gap-4">
        <span className="flex items-center gap-1.5 text-purple-600 font-semibold">
          <img src={El} />
          Classes
        </span>
        <h2 className="font-bold text-4xl lg:text-5xl">
            Popular Classes
        </h2>
        <p className="text-gray-400 text-md lg:text-lg text-center mb-25!">
            Marked by significant growth and exploration as toddlers transition from infancy.
        </p>
        <Splide
          options={{
            width: '100%',
            height:650,
              perPage: 3, 
              gap: "1.5rem",
              pagination: true,
              arrows: true,
              breakpoints: {
                1024: {
                  perPage: 1,
                  gap: "50px",
                },
              },
            }}
        >
            {slice.map((i)=>{
                return(
                    <SplideSlide>
                        <div className={`${i.className} h-138 md:h-150 pb-10! w-fit md:w-105 rounded-2xl  overflow-hidden group hover:translate-y-1.5 transition-all duration-300 mx-auto!`}>
                            <img className="group-hover:scale-102 transition-all duration-300" src={i.courseImage} alt={i.className} />
                            <div className="flex items-center gap-4 px-3! mt-3! text-white font-semi">
                                <span className="flex items-center gap-1">
                                    <IoPersonCircleSharp size={20}/>
                                    {i.age}
                                </span>
                                <span className="flex items-center gap-1">
                                    <GiDuration size={20}/>
                                    {i.duration}
                                </span>
                            </div>
                            <Link to={`/couses/${i.id}`}>
                             <h2 className="lg:text-center text-white text-lg max-w-100 md:text-2xl font-bold my-4! px-3! group-hover:text-yellow-300 group-hover:underline cursor-pointer">
                                {i.title}
                            </h2>
                            </Link>
                           
                            <div className="flex items-center gap-3 md:justify-between mb-5! px-3! w-full">
                                <div className="flex items-center gap-2">
                                    <FaStar size={20} color="gold"/>
                                    <FaStar size={20} color="gold"/>
                                    <FaStar size={20} color="gold"/>
                                    <FaStar size={20} color="gold"/>
                                    <FaStar size={20} color="gold"/>
                                </div>
                                <span className="flex items-center gap-1 text-white">
                                   ( {i.reviews}

                                    <span>
                                        Reviews)
                                    </span>
                                </span>
                            </div>
                            <div className="flex items-center justify-between border-t-2 border-gray-300 pt-3! px-3!">
                                <div className="flex items-center gap-3">
                                    <img className="w-15 h-15 rounded-full border-2 border-white " src={i.authorImage}/>
                                    <div className="flex flex-col items-center text-white">
                                        <p className="font-bold">
                                            {i.instructor}
                                        </p>
                                        <p className="text-gray-200">
                                          instructor
                                        </p>
                                    </div>
                                </div>
                                <p className="text-white text-2xl font-bold">
                                    {i.price}
                                </p>
                            </div>
                        </div>
                    </SplideSlide>
                )
            })}

        </Splide>

      </div>
    </section>
  );
}

export default PopCourses;
