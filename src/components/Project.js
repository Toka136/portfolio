import { useParams } from 'react-router-dom';
import'./Project.css'
import { useEffect, useState } from 'react';
function Project()
{
    const [project,setproject]=useState();
     const param=useParams();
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
    useEffect(()=>
    {
        console.log("id => ",param.id);
        const p=projects.find((f)=>parseInt(f.id)===parseInt(param.id));
        if(p)
        {
            setproject(p);
        }
// eslint-disable-next-line react-hooks/exhaustive-deps
    },[param])
   
    return(
        project&&
        <div className="project">
            <h1>{ project.name}</h1>
           <div className="filmicon">
           <a href={project.linklive} target="blank" className="icon" data-title="Live Demo">
  <i className="fa-solid fa-arrow-up-right-from-square"></i>
</a>

{project.linkgithub && (
  <a href={project.linkgithub} target="blank" className="icon" data-title="GitHub Repo">
    <i className="fa-brands fa-github"></i>
  </a>
)}

{project.linkfrontend && (
  <a href={project.linkfrontend} target="blank" className="icon" data-title="Frontend Code">
    <i className="fa-brands fa-github"></i>
  </a>
)}

{project.linkbackend && (
  <a href={project.linkbackend} target="_blank" rel="noopener noreferrer" data-title="Backend Code" style={{ opacity: 0.6 }}>
    <i className="fa-brands fa-github"></i>
  </a>
)}
            
           </div>
            <div>
                <img src={ project.img2} alt="project img" />
            </div>
            <div className='proj_info'>
           <div>
             <h2>about</h2>
            <p>{ project.about}</p>
           </div>
           <div>
             <h2> tools used</h2>
             <div className='tools'>
                { project.tool.map((x, index)=>
                {
                    return <span key={index}>{x}</span>
                })}
             </div>
           </div>
            </div>
        </div>
    )
}
export default Project;