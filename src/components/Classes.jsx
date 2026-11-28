import El from "../assets/title-img.svg";
import { programs } from "./ProgramesDATA";
function Classes() {
  return (
    <section className="pb-7! overflow-hidden">
      <div className="w-[95%] lg:w-[90%] mx-auto! flex flex-col items-center justify-center gap-4">
        <span className="flex items-center gap-1.5 text-purple-600 font-semibold">
          <img src={El} />
          Classes
        </span>
        <h2 className="text-2xl md:text-5xl font-semibold text-center">
            Find Classes For Every Age
        </h2>
        <p className="text-gray-400 text-md md:text-lg text-center">
            Marked by significant growth and exploration as toddlers transition from infancy.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1.5">
       
        {programs.map((i )=>{
            return(
                <div key={i.id} className={`${i.bgColor} rounded-lg lg:w-[82%] lg:h-70 h-auto px-3! py-3! text-white flex flex-col gap-3 group cursor-pointer hover:scale-102 hover:shadow-md hover:translate-y-2 transition-all duration-300 `}>
                    <span className="bg-white/20 w-13 h-13 rounded-lg flex items-center justify-center mb-1.5! ">
                        {i.icon}
                    </span>
                    <h3 className="text-lg lg:text-2xl font-semibold group-hover:text-yellow-400 transition-colors">
                        {i.title}
                    </h3>
                    <h4 >
                        {i.age}
                    </h4>
                    <p className="text-sm">
                        {i.description}
                    </p>
                </div>
            )
        })}
        
        </div>
      </div>

      
    </section>
  );
}

export default Classes;
