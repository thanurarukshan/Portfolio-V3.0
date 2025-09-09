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
    <div className='flex flex-col items-center justify-center h-screen'>
        <span className='text-7xl font-extrabold'>Hi, Welcome</span>
        <span className='text-3xl'>It's about me</span>
        {/* <span className='text-4xl font-bold text-blue-500'>Thanura Rukshan</span> */}
        <span
        className="text-4xl font-bold text-transparent bg-clip-text"
        style={{
            backgroundImage:
            "linear-gradient(to right, #40ffaa, #4079ff, #40ffaa)",
        }}
        >
        Thanura Rukshan
        </span>
        <span>Information and Communication Engineering (UG)</span>
        <span>Cloud | DevOps | Web | Linux | IaC | Docker | AWS</span>
        <div className='flex'>
            <a href="https://www.linkedin.com/in/thanura-rukshan-8b610b169/?originalSubdomain=lk">
                <LinkedInIcon fontSize="large" className="mx-1" />
            </a>
            <a href="https://github.com/thanurarukshan">
                <GitHubIcon fontSize="large" className="mx-1" />
            </a>
            <a href="https://www.facebook.com/thanura.rukshan.5">
                <FacebookIcon fontSize="large" className="mx-1" />
            </a>
            <a href="https://www.instagram.com/thanura_rukshan/">
                <InstagramIcon fontSize="large" className="mx-1" />
            </a>
            <a href="mailto:thanurarukshan2000@gmail.com">
                <EmailIcon fontSize="large" className="mx-1" />
            </a>
            <a href="https://wa.me/+94779371866">
                <WhatsAppIcon fontSize="large" className="mx-1" />
            </a>
        </div>
    </div>
  )
}

export default Homepage