// Contains constant data for using in website
// ! Don't remove anything from here if not sure

import { s } from "framer-motion/client";
import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  java,
  html,
  css,
  reactjs,
  spring,
  nodejs,
  hibernate,
  mysql,
  git,
  docker,
  project1,
  project2,
  youtube,
  linkedin,
  twitter,
  github,
} from "../assets";


import tap from "../assets/company/Tap.jpg";



   


// Navbar Links
export const NAV_LINKS = [
  {
    id: "about",
    title: "About",
    link: null,
  },
  {
  id: "education",
  title: "Education",
  link: null,
},

  {
    id: "work",
    title: "Work",
    link: null,
  },
   {
  id: "resume",
  title: "Resume",
  link: "https://drive.google.com/file/d/1YbpUeyDA12hFnv0LrdiLHFnEqfKgltnp/view?usp=sharing", 
},
  {
    id: "contact",
    title: "Contact",
    link: null,
  },
  // {
  //   id: "source-code",
  //   title: "Source Code",
  //   link: "https://github.com/java-dhileep",
  // },

 

] as const;
  
// Services

export const SERVICES = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Java Developer",
    icon: creator,
  },
] as const;

// Technologies
export const TECHNOLOGIES = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
{
  name: "Java",
  icon: java,
},


  {
    name: "React JS",
    icon: reactjs,
  },
  {
  name: "Spring",
  icon: spring,
},

  {
  name: "Hibernate",
  icon: hibernate,
},

  {
    name: "Node JS",
    icon: nodejs,
  },
 {
  name: "MySQL",
  icon: mysql,
},

  
  {
    name: "git",
    icon: git,
  },
  
  {
    name: "docker",
    icon: docker,
  },
] as const;

// Experiences
export const EXPERIENCES1 = [
  {
    title: "Full Stack  Developer Intern",
    company_name: "Tap Academy",
    icon: tap,
    iconBg: "#383E56",
    date: "March 2025 - September 2025",
    points: [
      "Developed full-stack modules using Core Java, JDBC, Servlets, JSP, and Spring Boot.",
      "Built and optimized CRUD operations with MySQL databases.",
      "Created responsive and structured UI components using HTML5, CSS3, JavaScript.",
      "Integrated frontend interfaces with backend REST APIs.",
      "Applied OOP concepts and MVC architecture.",
      "Collaborated using Git/GitHub for version control."  
    ],
  },
  
] as const;
export const EXPERIENCES2 = [
  {
    title: "SAP ABAP Intern", 
    company_name: "Vriksham Soft Tech",
    icon: tap,
    iconBg: "#383E56",
    date: "March 2024 - June 2024",
    points: [
      "Learned the basics of SAP ABAP programming, including reports, forms, and data dictionary.",
      "Assisted in simple code development and debugging tasks.",
      "Gained exposure to real-time SAP project environments and collaboration with functional teams.",
    ],
  },
  
] as const;


// Education
export const EDUCATION1 = [
  {
    degree: "Master of Computer Applications (MCA)",
    college: "Paavai College of Engineering",
    year: "2023 - 2025",
    cgpa: "7.9 CGPA",
    points: [
      "Successfully completed a full-time Java Full Stack Internship, gaining hands-on experience in building and maintaining web applications.",
      "Designed and developed two end-to-end full-stack web applications, handling frontend, backend, and database integration.",
      "Solved and practiced 500+ SQL queries, strengthening skills in database management, complex queries, and performance optimization.",
    ],
  },
] as const;
export const EDUCATION2 = [
  {
    degree: "Bachelor of Computer Science (Bsc)",
    college: "Don Bosco College",
    year: "2020 - 2023",
    cgpa: "7.7 CGPA",
    points: [
      "Completed a strong foundation in computer science fundamentals, including programming, data structures, databases, and software engineering.",
      "Gained hands-on academic experience in Java, Python, SQL, and web technologies through coursework and lab projects.",
      "Developed problem-solving and analytical skills through practical assignments, mini projects, and team-based work.",
    ],
  },
] as const;



// Projects

export const projects = [
  {
    name: "A Patient-Centric Healthcare Framework",
    description:
      "Developed a patient-centric healthcare system integrating IoT, cloud, and blockchain to enable real-time patient monitoring, secure scalable data storage, and trusted, interoperable data sharing among healthcare providers.",
    tags: [
      { name: "Java", color: "blue-text-gradient" },
      { name: "MySQL", color: "green-text-gradient" },
      { name: "html", color: "pink-text-gradient" },
      { name: "css", color: "orange-text-gradient" },
    ],
    image: project1,
    source_code_link:
      "https://github.com/Sanjaykumar322004/Food-Diat-Chart-Recomentation-using-ML",
  },

  {
    name: " Foodify– Food Delivery App",
    description:
      "Full-stack food delivery system with user authentication, cart system, GST calculation and invoice generation.",
    tags: [
      { name: "Java", color: "blue-text-gradient" },
      { name: "Servlets", color: "green-text-gradient" },
      { name: "MySQL", color: "pink-text-gradient" },
      { name: "Tomcat", color: "orange-text-gradient" },
      { name: "JDBC", color: "orange-text-gradient" },
    ],
    image: project2,
    source_code_link:
      "https://github.com/Sanjaykumar322004/Zyro-Food-Delivery-Web-Application",
  },
] as const;




export const SOCIALS = [
 
  {
    name: "Linkedin",
    icon: linkedin,
    link: "https://www.linkedin.com/in/dhileep-t-776151308?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "Twitter",
    icon: twitter,
    link: "https://twitter.com/DhileepT10",
  },
  {
    name: "GitHub",
    icon: github,
    link: "https://github.com/java-dhileep",
  },
] as const;
