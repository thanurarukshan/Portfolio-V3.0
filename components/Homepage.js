'use client'

import React from 'react'
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import FacebookIcon from "@mui/icons-material/Facebook";
import EmailIcon from "@mui/icons-material/Email";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from '@mui/icons-material/Instagram';
import GitHubIcon from "@mui/icons-material/GitHub";

function Homepage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6">
      
      {/* Container card */}
      <div className="text-center shadow-xl max-w-xl w-full">
        
        {/* Greeting */}
        <h1 className='text-4xl sm:text-6xl md:text-7xl font-extrabold text-white leading-tight'>
          Hi, Welcome
        </h1>

        {/* Subheading */}
        <p className='text-lg sm:text-2xl md:text-3xl text-white/90'>
          It's about me
        </p>

        {/* Name with gradient */}
        <h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text mb-2"
          style={{
            backgroundImage: "linear-gradient(to right, #40ffaa, #4079ff, #40ffaa)",
          }}
        >
          Thanura Rukshan
        </h2>

        {/* Degree */}
        <p className='text-sm sm:text-base md:text-lg text-white/80 mb-1'>
          Information and Communication Engineering (UG)
        </p>

        {/* Skills */}
        <p className='text-xs sm:text-sm md:text-base text-white/70 mb-4'>
          Cloud | DevOps | Web | Linux | IaC | Docker | AWS
        </p>

        {/* Social icons */}
        <div className='flex flex-wrap justify-center gap-4 mt-4'>
          {[{
            href: "https://www.linkedin.com/in/thanura-rukshan-8b610b169/?originalSubdomain=lk",
            icon: <LinkedInIcon />
          },{
            href: "https://github.com/thanurarukshan",
            icon: <GitHubIcon />
          },{
            href: "https://www.facebook.com/thanura.rukshan.5",
            icon: <FacebookIcon />
          },{
            href: "https://www.instagram.com/thanura_rukshan/",
            icon: <InstagramIcon />
          },{
            href: "mailto:thanurarukshan2000@gmail.com",
            icon: <EmailIcon />
          },{
            href: "https://wa.me/+94779371866",
            icon: <WhatsAppIcon />
          }].map((item, idx) => (
            <a key={idx} href={item.href} target="_blank" rel="noopener noreferrer"
               className="text-white hover:text-[#40ffaa] transition-transform transform hover:scale-110">
              {React.cloneElement(item.icon, { style: { fontSize: 36 } })}
            </a>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Homepage
