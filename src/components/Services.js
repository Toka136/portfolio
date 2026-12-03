import { useEffect, useRef } from "react";
import Service from "./Service"
import gsap from "gsap";

import { useDarkmode } from "../DarmmodeContext";

function Services(){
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
const services = [
    {
        num: "01",
        title: "Frontend Development",
        desc: "Building responsive and interactive web applications using React and Next.js. I create modern user interfaces with reusable components, efficient state management, and a focus on performance and user experience."
    },
    {
        num: "02",
        title: "Backend Development & REST APIs",
        desc: "Developing backend applications and RESTful APIs using Node.js, Express.js, and TypeScript. I build structured server-side logic, handle requests and responses, and implement scalable API architectures."
    },
    {
        num: "03",
        title: "Database Design & Management",
        desc: "Designing and managing relational and NoSQL databases using PostgreSQL, MongoDB, and Prisma ORM. I work on database schemas, relationships, queries, and efficient data management."
    },
    {
        num: "04",
        title: "Authentication & Security",
        desc: "Implementing secure authentication and authorization systems using JWT, refresh tokens, bcrypt, email verification, password recovery, and role-based access control."
    },
    {
        num: "05",
        title: "Full-Stack Web Development",
        desc: "Building complete web applications from frontend to backend, integrating React and Next.js interfaces with Node.js APIs and databases. I focus on clean code, maintainable architecture, and seamless communication between application layers."
    },
    {
        num: "06",
        title: "Deployment & Development Tools",
        desc: "Containerizing applications using Docker and preparing web applications for deployment. I work with Git, GitHub, Postman, and Nginx as part of the development and deployment workflow."
    }
];

    return(
        <div className={dark?"servs dark_mode":"servs"} ref={reff}>
            <h1 className={dark?"light best":"best"}>
                What can I <span>do</span>
            </h1>
            <div className="serv_cont">
                {services.map((s)=>
                {
                    return <Service serv={s}/>
                })}
            </div>
        </div>
    )
}
export default Services;