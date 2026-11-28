import { useState } from "react";
import { navLinks } from "../data/navLinks";
import { Link, useLocation } from "react-router-dom";
import { FaCaretDown } from "react-icons/fa";

function DropList({ items, isMobile }) {
   const location = useLocation()
  return (
    <ul
      className={
        isMobile
          ? "pl-4 border-l border-gray-400 mt-2! flex flex-col gap-1"
          : "flex flex-col gap-1.5 px-1.5 py-5! absolute top-full left-0 w-60 rounded-xl bg-white shadow-lg! invisible opacity-0 translate-y-3 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-50"
      }
    >
      {items.map((item) => (
        <li key={item.label}>
          <Link
            className={` w-full pl-3! h-10 flex items-center  rounded-md hover:bg-slate-200  transition-colors duration-300 ${location.pathname === item.path? 'text-primary-2' :'' }`}
            to={item.path}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Menu({ isMobile = false }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleMenu = (index) => {
    if (!isMobile) return;
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <ul
      className={
        isMobile
          ? "flex flex-col gap-3 pl-2"
          : "flex gap-9 items-center justify-between"
      }
    >
      {navLinks.map((item, index) => {
        const isOpen = index === openIndex;

        if (!item.children) {
          return (
            <li key={item.label}>
              <Link
                className={`block font-medium hover:text-primary-2 transition-colors ${location.pathname === item.path? 'text-primary-2' : ''}`}
                to={item.path}
              >
                {item.label}
              </Link>
            </li>
          );
        }

        return (
          <li key={item.label} className="relative group">
            <div className="flex items-center justify-between gap-1.5">
              <Link
                to={item.path}
                className="text-black hover:text-primary-2 font-medium transition-colors"
              >
                {item.label}
              </Link>

              {isMobile && (
                <button
                  type="button"
                  onClick={() => toggleMenu(index)}
                  className="p-1 text-black hover:text-primary-2 cursor-pointer"
                >
                  <FaCaretDown
                    className={`transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-primary-2!" : ""
                    }`}
                  />
                </button>
              )}

              {!isMobile && (
                <FaCaretDown className="text-black transition-transform duration-300 group-hover:rotate-180 group-hover:text-primary-2! cursor-pointer" />
              )}
            </div>

            {isMobile ? (
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <DropList items={item.children} isMobile={true} />
              </div>
            ) : (
              <DropList items={item.children} isMobile={false} />
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default Menu;