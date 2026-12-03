import { useNavigate } from "react-router-dom"
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css'; // basic styles
import 'swiper/css/navigation';
// import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import './styless.css';

// import required modules
import { EffectCoverflow, Pagination } from 'swiper/modules';

import { useDarkmode } from "../DarmmodeContext";
// gsap.registerPlugin(ScrollTrigger);
// import { useRecoilState } from "recoil";
gsap.registerPlugin(ScrollTrigger);

function Projects()
{ 
  
const[dark]=useDarkmode();
      const reff=useRef(null);
      useEffect(()=>
    {
        function fun()
        {
            
            gsap.fromTo(
            reff.current,
            {y:-50,opacity:0},
            {y:0,opacity:1,duration: 1.5,
        }
        );
        }
        fun();
    },[])
 
    const projects=[
 
        {
            "id":"2",
            "name":"Weather-App",
            "about":"This website allows users to check the weather by simply entering a city name. It instantly shows today’s weather along with a detailed 5-day forecast. With a clean and responsive design, it’s perfect for staying prepared wherever you go.",
            "img":" /weather.png",
            "img2":" /weather.png",
            "tool":["JSX" , "CSS" , "Bootstrap", "JavaScript" , "React"],
            "linklive":"https://weatherappforcity2.netlify.app/",
            "linkgithub":"https://github.com/Toka136/WeatherApp.git"
        },
        {
            "id":"3",
            "name":"healtcare-prescripto",
            "about":"a modern healthcare web platform designed to simplify patient interactions. The application includes features such as Admin profiles with specializations, booking slots for appointments, patient-friendly navigation, and secure user authentication.  ensuring a responsive and user-friendly interface.",
            "img":"./healthcare.png",
            "img2":"/Website.png ",
           "tool":["JSX" , "CSS" , "Bootstrap", "JavaScript" ,"React","Redux Toolkit","Framer Motion","Formik/Yup"],
           "linklive":"https://healtcare-prescripto.netlify.app/",
          "linkgithub": "https://github.com/Toka136/Prescripto_HealtCare.git"
        },
               {
  "id": "1",
  "name": "Task Management System",
"about": "A full-stack task management system with a strong focus on frontend development using React and TypeScript. Built responsive and interactive UI with features like real-time search, filtering, and state management using RTK Query. Integrated with secure backend APIs and implemented authentication flows.",  "img": "/taskFlow.png",
  "img2": "/taskflow_all.png",
"tool": ["React", "TypeScript", "RTK Query", "Redux", "CSS", "Bootstrap", "Node.js", "Express", "MongoDB"],
  "linklive": "https://plan-it-app-ts.vercel.app/",
  "linkfrontend": "https://github.com/Toka136/PlanIt-App-TS",
  "linkbackend": "https://github.com/Toka136/PlanIt-App"
},
       {
  "id": "4",
  "name": "BookStore",
  "about": "A full-stack e-commerce application for browsing books and managing online orders. Built with Node.js, Express.js, TypeScript, PostgreSQL, Prisma ORM, and Next.js. Features 55 REST API endpoints across 15 modules, including authentication, user management, books, orders, payments, and admin management. Implements JWT authentication, email verification, password recovery, and role-based authorization.",
  "img": "/bookstore.png",
  "img2": "/all_bookstore.png",
  "tool": ["Next.js", "React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Prisma", "Redis"],
  "linklive": "https://e-commerce-fullstack-8tow.vercel.app/",
  "linkgithub": ""
},
{
  "id": "5",
  "name": "Enayty",
  "about": "A production healthcare web application built with Next.js, React, and TypeScript. Led the frontend development, translating application requirements into responsive user interfaces and implementing frontend functionality across the application.",
  "img": "/enayty.png",
  "img2": "/all_enayty.png",
  "tool": ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST API"],
  "linklive": "https://enaity.net/",
  "linkgithub": ""
}
       
    ]
    const navigate=useNavigate();
    function getproject(x)
    {
        navigate(`/projects/${x.id}`);
        
    }
  
     useEffect(() => {
    const handleResize = () => {
      // const width = window.innerWidth;

     
    };

    handleResize(); 

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
        // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
    return(
        <div  ref={reff} className={dark?"special_ground_dark":"special_ground"}>
        <div >
             <h1 className={dark?"light best":"best"} >
                My <span>Best</span> Creations
                </h1>
                <p className={dark?"desc light_text":"desc"}>Designing and Developing Robust and Stylish Web Applications for a Decade and Counting</p> 
         </div>  
         <div className="swiper-container-wrapper">
  <Swiper
  effect={'coverflow'}
  grabCursor={true}
  centeredSlides={true}
  slidesPerView={'auto'}
  coverflowEffect={{
    rotate: 15,
    stretch: 10,
    depth: 150,
    modifier: 1.5,
    slideShadows: false,
  }}
  loop={true}
  initialSlide={Math.floor(projects?.length / 2) || 3}  
  pagination={{ clickable: true }}
  modules={[EffectCoverflow, Pagination]}
  className="mySwiper"
>
    {projects ? projects.map((f) => (
      <SwiperSlide key={f.id}>
        <div className="proj" onClick={() => getproject(f)}>
          <img className="proj_img" src={f.img} alt={f.name} />
          <div className="proj_info">
            <h3 className="proj_name">{f.name}</h3>
          </div>
        </div>
      </SwiperSlide>
    )) : null}
  </Swiper>
</div>
        </div> 
        
    )
  
}
export default Projects;