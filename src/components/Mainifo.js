import { NavLink, useLocation } from 'react-router-dom'
import './maininfo.css'
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import AOS from "aos";
import "aos/dist/aos.css";
// import Globe  'react-globe.gl';
import { useDarkmode } from '../DarmmodeContext';
import { SiNextdotjs } from '@icons-pack/react-simple-icons';
import "devicon/devicon.min.css";
// gsap.registerPlugin(ScrollTrigger);
function Maininfo()
{
const[dark]=useDarkmode();
      const location = useLocation();


  useEffect(() => {
    const hash = location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);
  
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
    useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
    return(
        <div className={dark?"maininfo dark_mode":"maininfo" } style={{ overflowX: "hidden" }}>
            <div className="maininf_cont" ref={reff}>
          <div className='info'>
    <p className={dark && "light"}>Hey, I'm Toka </p>

    <h1 className={dark && "light"}>
        Full-Stack <span>Developer</span>
    </h1>

    <p className={dark && "light_text"}>
        I build modern, responsive web applications using React,
        Next.js, Node.js, and Express. Passionate about developing
        scalable solutions, designing RESTful APIs, and creating
        seamless user experiences across the entire stack.
    </p>

    <div className='buttons'>
        <a
            rel="noreferrer"
            href='https://drive.google.com/file/d/1TvuYHSlCYAJnwMl1IApBVo3mCUDFpWyG/view?usp=drive_link'
            target='_blank'
        >
            My Resume
        </a>

        <NavLink to={'/projects'} className={dark && "light_button"}>
            Browse Projects
        </NavLink>
    </div>
</div>
            <div className='img'>
                <div className='img_border'>
                <img src="./profile.jpeg" alt=''/>
            </div>
            </div>
            </div>
             <div className="about" data-aos="fade-right">
    <div className='about_cont'>
        <h1 className={dark ? "light best" : "light"}>
            my <span>story</span>
        </h1>

        <p className={dark ? 'light_text about_text' : "about_text"}>
            I'm a Full-Stack Developer with hands-on experience
            building modern web applications using React, Next.js,
            Node.js, and Express.js.

            I enjoy working across the entire development process,
            from creating responsive and interactive user interfaces
            to building RESTful APIs, implementing authentication,
            and designing databases.

            I have experience working with TypeScript, PostgreSQL,
            Prisma ORM, MongoDB, and Redis, along with Docker for
            containerization and deployment.

            I'm passionate about writing clean, maintainable code,
            solving problems, and continuously improving my technical
            skills while building real-world applications.
        </p>
    </div>
</div>
         <div className="edu" data-aos="fade-left" >
            <h1 className={dark?"light best":"light"} >
                my <span>education</span>
            </h1>
            <div className="collage">
    <p className={dark && "light_text"}>2022 – 2026</p>

    <p className={dark && "light_text"}>
        Bachelor's Degree in Computer and Information Sciences
    </p>

    <p className={dark && "light_text"}>Ain Shams University</p>

    <p className={dark && "light_text"}>
        Courses: Object-Oriented Programming, Data Structures,
        Algorithms, Operating Systems, Database Systems,
        Web Development, and Software Engineering.
    </p>
</div>
        </div>
<div className="exp" id="experience">

    <h1 className={dark ? "light best" : "light"}>
        professional <span>experience</span>
    </h1>

    <div className="edu">

        {/* Al-Arcade */}
        <div className="collage" data-aos="fade-right">
            <p className={dark && "light_text"}>
                September 2025 – May 2026
            </p>

            <p className={dark && "light_text"}>
                Software Developer | Full-Stack
            </p>

            <p className={dark && "light_text"}>
                <span>Al-Arcade</span>
            </p>

            <div className="abs">
                <div>
                    <h2>Professional Experience</h2>

                    <p className={dark && "light_text"}>
                        ◦ Developed and customized WordPress websites using Elementor, WooCommerce, and LearnDash.
                    </p>

                    <p className={dark && "light_text"}>
                        ◦ Contributed to React-based applications by implementing frontend features and improving user experience.
                    </p>

                    <p className={dark && "light_text"}>
                        ◦ Worked with Node.js backend functionality and helped resolve a refresh-token authentication issue.
                    </p>

                    <p className={dark && "light_text"}>
                        ◦ Worked on application features including authentication, user profiles, password reset, email verification, and course enrollment.
                    </p>

                    <div className="special"></div>
                </div>
            </div>
        </div>

    </div>

    {/* Internships */}
    <h1 className={dark ? "light best" : "light"}>
        my <span>internships</span>
    </h1>

    <div className="edu">

        {/* Web Master */}
        <div className="collage" data-aos="fade-right">
            <p className={dark && "light_text"}>
                September 2024 – December 2024
            </p>

            <p className={dark && "light_text"}>
                Front-End Intern
            </p>

            <p className={dark && "light_text"}>
                <span>Web Master</span>
            </p>

            <div className="abs">
                <div>
                    <h2>Internship Highlights</h2>

                    <p className={dark && "light_text"}>
                        ◦ Developed responsive landing pages using HTML, CSS, and JavaScript.
                    </p>

                    <p className={dark && "light_text"}>
                        ◦ Built a React-based e-commerce application with interactive UI components.
                    </p>

                    <p className={dark && "light_text"}>
                        ◦ Implemented a shopping cart using vanilla JavaScript and DOM manipulation.
                    </p>

                    <div className="special"></div>
                </div>
            </div>
        </div>

        {/* Digital Egypt Pioneers */}
        <div className="collage" data-aos="fade-left">
            <p className={dark && "light_text"}>
                April 2024 – October 2024
            </p>

            <p className={dark && "light_text"}>
                Front-End Intern
            </p>

            <p className={dark && "light_text"}>
                <span>Digital Egypt Pioneers</span>
            </p>

            <div className="abs">
                <div>
                    <h2>Internship Highlights</h2>

                    <p className={dark && "light_text"}>
                        ◦ Completed four frontend projects using HTML, CSS, JavaScript, React, and Bootstrap.
                    </p>

                    <p className={dark && "light_text"}>
                        ◦ Applied responsive design principles and API integration.
                    </p>

                    <div className="special"></div>
                </div>
            </div>
        </div>

    </div>
</div>
         <div className="skilles_cont" data-aos="fade-right">
        <h1 className={dark?"light best":"light"}>
            my
            <span>skills</span>
        </h1>
        <div className='skills_photo'>
            <div >
                <img alt='' src='/skills.jpg'/>
            </div>
     
<div className="skills">
    {/* Frontend */}
    <div className="skill" title="HTML5">
        <i className="devicon-html5-plain colored"></i>
    </div>

    <div className="skill" title="CSS3">
        <i className="devicon-css3-plain colored"></i>
    </div>

    <div className="skill" title="JavaScript">
        <i className="devicon-javascript-plain colored"></i>
    </div>

    <div className="skill" title="React">
        <i className="devicon-react-original colored"></i>
    </div>

  <div className="skill" title="Next.js">
    <SiNextdotjs size={42} color={ "#6E06F2"} />
</div>

    <div className="skill" title="Bootstrap">
        <i className="devicon-bootstrap-plain colored"></i>
    </div>

    <div className="skill" title="Tailwind CSS">
        <i className="devicon-tailwindcss-original colored"></i>
    </div>

    {/* Backend */}
    <div className="skill" title="Node.js">
        <i className="fa-brands fa-node-js"></i>
    </div>

    <div className="skill" title="Express.js">
        <i className="devicon-express-original"></i>
    </div>

    <div className="skill" title="TypeScript">
        <i className="devicon-typescript-plain colored"></i>
    </div>

    {/* Database */}
    <div className="skill" title="PostgreSQL">
        <i className="devicon-postgresql-plain colored"></i>
    </div>

    <div className="skill" title="MongoDB">
        <i className="devicon-mongodb-plain colored"></i>
    </div>

    <div className="skill" title="Prisma">
        <i className="devicon-prisma-original"></i>
    </div>

    <div className="skill" title="Redis">
        <i className="devicon-redis-plain colored"></i>
    </div>

    {/* Tools & DevOps */}
    <div className="skill" title="Docker">
        <i className="devicon-docker-plain colored"></i>
    </div>

    <div className="skill" title="Git">
        <i className="devicon-git-plain colored"></i>
    </div>

    <div className="skill" title="GitHub">
        <i className="devicon-github-original"></i>
    </div>

    <div className="skill" title="Postman">
        <i className="devicon-postman-plain colored"></i>
    </div>

    <div className="skill" title="Nginx">
        <i className="devicon-nginx-original colored"></i>
    </div>
</div>

    </div> 
    </div>
        </div>
    )
}
export  default Maininfo;