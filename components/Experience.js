import React from 'react'

function Experience() {
  return (
    <div className='flex flex-col items-center justify-start min-h-screen p-4 sm:p-6'>

      {/* Title */}
      <span className='text-4xl sm:text-5xl md:text-6xl font-extrabold text-center mt-8 mb-6'>
        Experience
      </span>

      {/* Experience content */}
      <div className='flex flex-col items-start text-left max-w-3xl'>
        
        <div className="mt-6">
          <span className="text-2xl sm:text-3xl font-semibold">Trainee DevOps Engineer</span>
          <span className="text-xl sm:text-2xl font-medium block mt-1">hSenid Mobile Solutions</span>
          <p className="text-sm sm:text-base md:text-lg leading-relaxed mt-2">
            Created Ansible Scripts to automate tasks - (Disk Partitioning, Fresh OS Setup) helps to reduce the time it takes to do the same thing on multiple servers. Testing and debugging pre-written ansible scripts on MySQL, mongoDB binary.
          </p>
        </div>

        <div className="mt-6">
          <p className="text-sm sm:text-base md:text-lg leading-relaxed">
            Security Hardening on Apache server (CIS | Apache 2.4) - made changes on configuration files and change the user privileges and access permissions to achieve the preposed hardening level.
          </p>
        </div>

        <div className="mt-6">
          <p className="text-sm sm:text-base md:text-lg leading-relaxed">
            Experience with clustered systems (PCS Clusters) - Worked with a web server hosted on clustered system, where multiple systems work on same task to certify higher availability and load balancing.
          </p>
        </div>

        <div className="mt-6">
          <p className="text-sm sm:text-base md:text-lg leading-relaxed">
            API Endpoint testing (Postman, curl, wiremock) - tested endpoints configured in Apache httpd server after applying security patches.
          </p>
        </div>

        <div className="mt-6">
          <p className="text-sm sm:text-base md:text-lg leading-relaxed">
            System Monitoring (Grafana, Prometheus, snmp notifier, alertmanager, node exporter) - configured system to monitor status of modules, configure to send email alerts using snmp-notifier.
          </p>
        </div>

        <div className="mt-6">
          <p className="text-sm sm:text-base md:text-lg leading-relaxed">
            Shell Scripting - wrote shell scripts to automate tasks (backup creation), read and understand complex shell-based framework written for filehousekeeping, log rolling, monitoring. Created a Linux tool to compare two directories with file permission, ownership, and content comparison.
          </p>
        </div>

        <div className="mt-6">
          <p className="text-sm sm:text-base md:text-lg leading-relaxed">
            Working in Agile environment with two-week sprint time, daily standups. (SDLC)
          </p>
        </div>

        <div className="mt-6 mb-8">
          <p className="text-sm sm:text-base md:text-lg leading-relaxed">
            Experience in Git environments, Linux filesystems/tools, networking concepts/diagrams, network hardening methodologies, OS hardening methodologies.
          </p>
        </div>

      </div>
    </div>
  )
}

export default Experience
