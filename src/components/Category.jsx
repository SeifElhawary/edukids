import El1 from "../assets/ctg-01.svg";
import El2 from "../assets/ctg-02.svg";
import El3 from "../assets/ctg-03.svg";
import El4 from "../assets/ctg-04.svg";
import El5 from "../assets/ctg-05.svg";
import El from "../assets/title-img.svg";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
function Category() {
  const cat = [
    { name: "Languages", img: El1, bg: "bg-indigo-600" },
    { name: "Coding", img: El2, bg: "bg-purple-600" },
    { name: "Math", img: El3, bg: "bg-emerald-600" },
    { name: "Music", img: El4, bg: "bg-amber-700" },
    { name: "Writing", img: El5, bg: "bg-orange-600" },
    { name: "Coding", img: El2, bg: "bg-purple-600" },
    { name: "Languages", img: El1, bg: "bg-indigo-600" },
  ];
  return (
    <section className="h-auto overflow-hidden mb-20!">
      <div className="flex flex-col items-center justify-center mt-20! gap-5 w-[95%] lg:w-[90%] mx-auto!">
        <span className="flex items-center gap-1.5 text-purple-600 font-bold">
          <img src={El} />
          Category
        </span>
        <h2 className="font-bold text-3xl lg:text-5xl ">
          Popular Class Topics
        </h2>
        <p className="text-gray-400 text-md lg:text-lg mb-20! text-center">
          Marked by significant growth and exploration as toddlers transition
          from infancy.
        </p>
        <Splide
        options={{
            width: '100%',
            height:320,
              perPage: 6, 
              gap: "1.5rem",
              pagination: true,
              arrows: true,
              breakpoints: {
                1280: {
                  perPage: 5,
                  gap: "1.25rem",
                },
                1024: {
                  perPage: 3,
                  gap: "1rem",
                },
                640: {
                  perPage: 1,
                  gap: "0.75rem",
                },
              },
            }}
        >
          {cat.map((item) => {
            return (
              <SplideSlide>
               <div className="flex flex-col items-center gap-3 group hover:translate-y-2 transition-all duration-300">
                <div className={`w-50 h-50 rounded-full ${item.bg} flex items-center justify-center`} >
                  <img src={item.img} className="w-[70%] group-hover:scale-105 transition-all duration-300" alt={item.name} />
                </div>
                <span className={`${item.bg} text-white border-2 border-black shadow-md  font-semibold px-7! py-2.5! rounded-full group-hover:bg-transparent group-hover:text-black transition-colors duration-300`}>
                  {item.name}
                </span>
               </div>
              </SplideSlide>
            );
          })}
        </Splide>
      </div>
    </section>
  );
}

export default Category;
