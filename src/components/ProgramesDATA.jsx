import { FaChild, FaGraduationCap, FaBookOpen, FaChalkboardTeacher } from "react-icons/fa";

export const programs = [
  {
    id: 1,
    title: "Toddler",
    age: "(1 – 3 Years)",
    description: "A toddler is a child typically between the ages of 1 and 3 years old.",
    icon: <FaChild size={26}/>,
    bgColor: "bg-[#7C65E8]",
  },
  {
    id: 2,
    title: "Preschool",
    age: "(2 – 4 Years)",
    description: "Preschool programs help children develop social, emotional, and learning skills.",
    icon: <FaGraduationCap size={26}/>,
    bgColor: "bg-[#FF6B25]",
  },
  {
    id: 3,
    title: "Kindergarten",
    age: "(4 – 5 Years)",
    description: "Kindergarten prepares children for formal schooling through fun activities.",
    icon: <FaBookOpen size={26}/>,
    bgColor: "bg-[#B450CA]",
  },
  {
    id: 4,
    title: "Pre-K Program",
    age: "(5 – 6 Years)",
    description: "Pre-K programs focus on early literacy, creativity, and school readiness.",
    icon: <FaChalkboardTeacher size={26}/>,
    bgColor: "bg-[#05A754]",
  },
];

import courseImg01 from "../assets/course-image-01.jpg";
import courseImg02 from "../assets/course-image-02.jpg";
import courseImg03 from "../assets/course-image-03.jpg";



export const CourseData = [
  {
    id: 1,
    badge: "PRESCHOOL PROGRAM",
    title: "Early Explorers (Ages 3-5)",
    description:
      "An introduction to colors, shapes, creativity, and basic artistic expressions through fun activities and interactive learning.",
    features: ["ABC Adventure", "Little Scientists"],
    image: courseImg01,
    bg: "bg-[#635AD9]",
  },
  {
    id: 2,
    badge: "ELEMENTARY PROGRAM",
    title: "Primary School (Ages 6-11)",
    description:
      "Encouraging curiosity and creativity through engaging educational activities, mathematics, science, and teamwork.",
    features: ["Math Mania", "Science Safari"],
    image: courseImg02,
    bg: "bg-[#169E4E]",
  },
  {
    id: 3,
    badge: "ADVANCED PROGRAM",
    title: "Middle School (Ages 12-14)",
    description:
      "Building future-ready skills through coding, robotics, innovation, problem-solving, and collaborative projects.",
    features: ["Coding", "Robotics"],
    image: courseImg03,
    bg: "bg-[#F26419]",
  },
];