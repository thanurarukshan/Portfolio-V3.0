import React from 'react'

function Experience() {
  return (
    <div className='flex flex-col items-center justify-center h-screen'>
        <span className='text-7xl font-extrabold'>Experience</span>
        < div className='flex flex-col items-start mx-7 xl:mx-0 text-justify'>
            <span className="my-2 text-4xl mt-10 font-semibold">Trainee DevOps Engineer</span>
            <span className="text-3xl mb-4 font-medium">hSenid Mobile Solutions</span>
            <span className="my-2 text-lg xl:text-2xl">Created Ansible Scripts to automate tasks - (Disk Partitioning, Fresh OS Setup) helps to reduce the time it takes to do the same thing on multiple servers. Testing and debugging pre-written ansible scripts on MySQL, mongoDB binary.</span>
            <span className="my-2 text-lg xl:text-2xl">Security Hardening on Apache server (CIS | Apache 2.4) - made changes on configuration files and change the user privileges and access permissions to achieve the preposed hardening level.</span>
            <span className="my-2 text-lg xl:text-2xl">Experience with clustered systems (PCS Clusters) - Worked with a web server hosted on clustered system, where multiple systems work on same task to certify higher availability and load balancing.</span>
            <span className="my-2 text-lg xl:text-2xl">API Endpoint testing (Postman, curl, wiremock) - tested endpoints configured in Apache httpd server after applying security patches.</span>
            <span className="my-2 text-lg xl:text-2xl">System Monitoring (Grafana, Prometheus, snmp notifier, alertmanager, node exporter)- configure system to monitor status of modules, configure to send email alerts using snmp-notifier </span>
            <span className="my-2 text-lg xl:text-2xl">Shell Scripting - wrote shell scripts to automate tasks (backup creation), read and understand complex shell based framework written for filehousekeeping, log rolling, monitoring. create a Linux tool to compare two directories with file permission, ownership and content comparison</span>
            <span className="my-2 text-lg xl:text-2xl">Working in Agile environment with two week sprint-time, daily standups. (SDLC)</span>
            <span className="my-2 text-lg xl:text-2xl">Experience in Git environments, Linux filesystems/tools, networking concepts/diagrams, network hardening methodologies, OS hardening methodologies.</span>
        </div>
    </div>
  )
}

export default Experience