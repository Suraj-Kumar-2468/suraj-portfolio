/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { 
  ShieldCheck, 
  Box, 
  Settings, 
  Gavel, 
  Code2, 
  Globe, 
  Database, 
  Cloud, 
  BrainCircuit,
  ArrowRight,
  Download,
  Linkedin,
  Github,
  Mail,
  Phone,
  Menu,
  X
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  const cvLink = "https://drive.google.com/file/d/1BNL5bQ2Y_sSbBV9AT6etSCE3GcQmtoRM/view?usp=sharing";

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-effect py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
        <span className="text-xl font-headline font-bold tracking-[0.1em] text-primary">Suraj Kumar</span>
        
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className="font-headline tracking-[0.05em] uppercase text-sm font-bold text-on-surface-variant hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a 
            href={cvLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex bg-primary text-on-primary px-6 py-2 rounded-md font-headline text-sm font-bold uppercase tracking-wider hover:scale-105 active:scale-95 transition-transform items-center gap-2"
          >
            <Download size={16} />
            Download CV
          </a>
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-surface border-t border-outline-variant/20 p-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className="font-headline tracking-[0.05em] uppercase text-sm font-bold text-on-surface-variant"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href={cvLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-on-primary px-6 py-3 rounded-md font-headline text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <Download size={16} />
            Download CV
          </a>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  const particles = Array.from({ length: 30 });

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-surface">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(170,255,220,0.1),transparent_70%)]"></div>
        <div className="grid grid-cols-12 h-full w-full pointer-events-none opacity-20">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="col-span-1 border-r border-primary/10 h-full"></div>
          ))}
        </div>
        
        {/* Floating Particles */}
        {particles.map((_, i) => (
          <div 
            key={i} 
            className="particle" 
            style={{ 
              left: `${Math.random() * 100}%`, 
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: Math.random() * 0.5
            }}
          ></div>
        ))}

        {/* Glitch Text Decoration */}
        <div className="absolute top-1/2 right-1/4 font-mono text-[8px] text-primary/30 leading-relaxed hidden lg:block code-glitch select-none">
          01010110 01101001 <br/>
          01110011 01110101 <br/>
          01100001 01101100 <br/>
          01101001 01111010 <br/>
          01100101 00000000
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full flex flex-col items-center text-center space-y-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <span className="font-label text-primary tracking-[0.4em] uppercase text-xs md:text-sm font-bold block">
            Senior Software Engineer
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-headline font-bold tracking-tight text-white leading-[0.9] py-4">
            Suraj Kumar
          </h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-on-surface-variant max-w-4xl font-light leading-relaxed mx-auto"
        >
          Senior Software Engineer with 4+ years of experience architecting high-performance, multi-tenant cloud 
          applications. Expert in <span className="text-primary font-medium">React.js</span>, 
          <span className="text-secondary font-medium">Node.js</span>, 
          <span className="text-tertiary font-medium">TypeScript</span>, and 
          <span className="text-primary font-medium">.NET Core</span>, with deep proficiency in 
          <span className="text-secondary font-medium">Azure Cloud Services</span> and 
          <span className="text-tertiary font-medium">Kafka</span>.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col md:flex-row gap-6 justify-center"
        >
          <a href="#projects" className="bg-primary text-on-primary px-10 py-5 rounded-md font-headline font-bold uppercase tracking-[0.2em] text-sm flex items-center gap-3 group transition-all hover:shadow-[0_0_30px_rgba(170,255,220,0.3)]">
            Explore Projects
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#contact" className="border border-outline-variant/30 text-white hover:border-primary px-10 py-5 rounded-md font-headline font-bold uppercase tracking-[0.2em] text-sm transition-all">
            Get In Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const Experience = () => {
  const experiences = [
    {
      period: 'FEB 2024 — PRESENT',
      role: 'Senior Software Developer',
      company: 'Terawe corporation, Bengaluru (India)',
      description: 'B2C/B2B Products. Architecting high-performance, multi-tenant cloud applications.',
      bullets: [
        'Manage-X Suite: Multi-tenant cloud operations & governance platform enabling institutional identity management, policy provisioning, workflow-driven approvals, user segmentation, and administrative observability across Azure tenants.',
        'Engineered an HPC Environment for Genome Sequencing: Implemented a High Performance Computing (HPC) using Azure CycleCloud and Slurm scheduler for genome sequencing. Developed an Azure AI-driven middleware scheduler to intelligently interpret work modules, break them into multi-stage jobs, and dynamically provision CycleCloud clusters, significantly enhancing computational throughput.',
        'Agentic AI Legal Workflow Engine: AI-driven semantic retrieval and cross-document reference system using Azure AI Foundry + AI Search, improving legal case document association, evidence ranking.',
        'Corporate Interactive Web Layer: GSAP-based high-fidelity brand experience site with smooth motion sequencing, adaptive transitions, and reduced layout repaint overhead for consistent frame pacing.',
        'Built reusable UI architecture using React.js + TypeScript with shared component patterns, domain-driven view models, and layout primitives (UI development effort ↓40%).',
        'Integrated semantic search pipelines using Azure AI Foundry + Azure AI Search with embedding indexing and multi-stage ranking (lookup latency ↓45%).',
        'Implemented Power Apps + Dataverse + .NET Core orchestration for role-governed data management and configurable workflow authorization.',
        'Optimized hydration boundaries, memoized render regions, and incremental API streaming.',
        'Defined structured logging schema, distributed tracing keys, correlation IDs, and environment-based event labels for Application Insights dashboards (root-cause analysis time ↓30%).',
        'Built container-based release pipelines using Docker + Azure DevOps and staged rollout via App Service slots enabling zero-downtime deployments.'
      ],
      tech: 'React.js, TypeScript, GSAP, .NET Core, C#, Power Apps, Azure AI Foundry, Azure AI Search, Dataverse, Logic Apps, Application Insights, Docker, Azure DevOps'
    },
    {
      period: 'MAR 2023 — FEB 2024',
      role: 'Software Engineer (Fullstack engineer)',
      company: 'Seekware, Noida',
      description: 'Service Based Company. Developed enterprise-grade applications.',
      bullets: [
        'Athletic Estate: Real-time coaching, streaming, training analytics, and interactive collaboration system with live chat, voice/video conferencing, and synchronized presence state.',
        'Distributed Event Signaling Stack: Kafka-based event coordination system for chat delivery, user presence, media sync, and multi-session broadcast orchestration.',
        'Delivered 30+ SPAs using React.js + Next.js + TypeScript with SSR and streaming hydration (performance >98%).',
        'Developed Node.js + Express backend service layer supporting 200K+ daily requests with optimized caching, request pipelining, and route precomputation (p95 latency ↓22%).',
        'Implemented Kafka Consumer Group orchestration ensuring <50ms lag and 99.8% event delivery reliability.',
        'Integrated Socket.io + Jitsi/WebRTC for real-time voice/video sessions with ICE fallback and adaptive bitrate logic (session stability ↑35%).',
        'Configured Azure Monitor + Google Analytics dashboards for engagement, feature adoption, and drop-off detection (retention ↑25%).'
      ],
      tech: 'React.js, Next.js, TypeScript, Node.js, Express, Kafka, Socket.io, Jitsi/WebRTC, Redux Toolkit, Azure Monitor, Google Analytics'
    },
    {
      period: 'OCT 2021 — MAR 2023',
      role: 'Full Stack Web Developer',
      company: 'Tycho Technologies, Noida (India)',
      description: 'SAAS & HealthCare Tech focus. Tycho Technologies(SAAS, HealthCare Tech).',
      bullets: [
        'Sharemeister: Social collaboration marketplace enabling async and live messaging interactions.',
        'Rocket.Chat VoIP Integration Layer: Real-time encrypted voice routing and presence sync with WebRTC transport.',
        'Multi-Tenant Platform Foundation: Node.js + TypeScript backend scaffolding for shared modules, routing, session lifecycle, and authorization.',
        'Built modular backend framework enabling scalable, multi-client deployments (backend reuse ↑45%).',
        'Migrated UI from jQuery to React, applying virtualization and memoization strategies (DOM reflow ↓35%, page load ↓25%).',
        'Integrated WebRTC + WebSocket signaling with adaptive connection fallback improving media call stability (voice jitter ↓22%).',
        'Managed deployments on Azure Kubernetes Service (AKS) using rolling and blue-green upgrade patterns (uptime 99.9%).'
      ],
      tech: 'React.js, Next.js, Gatsby, Bootstrap, Node.js, TypeScript, Rocket.Chat, WebRTC, AKS, Nginx, Azure Application Insights'
    }
  ];

  return (
    <section id="experience" className="py-32 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
          <h2 className="text-5xl font-headline font-bold tracking-[0.05em]">Experience</h2>
          <p className="font-label text-on-surface-variant max-w-xs text-sm uppercase tracking-widest leading-loose">
            Proven track record of optimizing system reliability and maintaining 99.9% uptime.
          </p>
        </div>

        <div className="space-y-16">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 group"
            >
              <div className="pt-2">
                <span className="font-label text-sm text-on-surface-variant uppercase">{exp.period}</span>
              </div>
              <div className="relative pl-12 border-l border-outline-variant/30 group-hover:border-secondary transition-all duration-500">
                <div className="absolute -left-[5px] top-2 w-2 h-2 bg-secondary rounded-sm transition-transform group-hover:scale-150"></div>
                <h3 className="text-2xl font-headline font-bold text-white mb-1">{exp.role}</h3>
                <div className="text-secondary font-label uppercase tracking-widest text-sm mb-4">{exp.company}</div>
                <p className="text-on-surface-variant max-w-3xl leading-relaxed mb-4">
                  {exp.description}
                </p>
                <ul className="space-y-2 max-w-3xl mb-6">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i} className="text-on-surface-variant text-sm flex gap-2">
                      <span className="text-primary">•</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
                <div className="text-[10px] font-label font-bold text-primary/60 uppercase tracking-widest">
                  <span className="text-white/40 mr-2">Tech:</span> {exp.tech}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: 'Copilot–Sentinel Security Automation',
      description: 'Designed SOAR workflows across Microsoft Sentinel, Microsoft Teams, and Security Copilot using Microsoft Graph API and Azure Logic Apps, reducing MTTR by 50%. Implemented automated incident triage, alert enrichment, and response pipelines for real-time threat handling. Improved security operations consistency and analyst productivity through end-to-end automation.',
      category: 'Security',
      icon: <ShieldCheck className="text-primary" size={40} />,
      tags: ['Microsoft Sentinel', 'Graph API', 'Logic Apps']
    },
    {
      title: 'Scanamaze',
      description: 'Built a browser-based 3D object reconstruction system using React, Three.js, and GSAP. Optimized rendering pipelines and animation handling to minimize draw calls and memory overhead. Reduced render latency by 40% and memory usage by 25%, enabling smooth interactive 3D visualization.',
      category: 'Graphics',
      icon: <Box className="text-primary" size={40} />,
      tags: ['React', 'Three.js', 'GSAP']
    },
    {
      title: 'Manage-X Control Plane',
      description: 'Developed a multi-tenant governance console using React and .NET Core for deployment and platform management. Implemented automated container rollouts, validation checks, and observability integration. Reduced deployment errors by 60% and maintained 99.7% uptime across environments.',
      category: 'Cloud',
      icon: <Settings className="text-primary" size={40} />,
      tags: ['React', '.NET Core', 'Kubernetes']
    },
    {
      title: 'Agentic AI Legal Suite',
      description: 'Implemented semantic document retrieval using Azure AI Search with NLP-based indexing. Built AI-powered cross-document search to improve contextual linking and relevance ranking. Reduced manual legal review by 40% and improved search precision by 30%.',
      category: 'AI',
      icon: <Gavel className="text-primary" size={40} />,
      tags: ['Azure AI Search', 'NLP', 'AI Foundry']
    },
    {
      title: 'Storage Inspector',
      description: 'Built Azure and Microsoft 365 resource analytics using Next.js, Microsoft Graph API, and Copilot. Delivered intelligent dashboards for storage usage, trends, and optimization insights. Improved operational efficiency by 30% through enhanced cloud visibility and AI-driven analysis.',
      category: 'Analytics',
      icon: <Database className="text-primary" size={40} />,
      tags: ['Next.js', 'Graph API', 'Copilot']
    },
    {
      title: 'Athletic Estate',
      description: 'Developed a real-time collaboration platform using React, Apache Kafka, and Jitsi. Implemented distributed event orchestration for scalable, low-latency communication. Supported 5,000 concurrent users with end-to-end latency under 200 ms.',
      category: 'Real-time',
      icon: <BrainCircuit className="text-primary" size={40} />,
      tags: ['React', 'Kafka', 'Jitsi']
    }
  ];

  return (
    <section id="projects" className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-24">
          <h2 className="text-5xl font-headline font-bold tracking-[0.05em] mb-4">Key Projects</h2>
          <div className="w-24 h-1 bg-primary"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-surface-container overflow-hidden hover:bg-surface-container-high transition-all duration-500 hover:-translate-y-2"
            >
              <div className="absolute left-0 top-0 w-[2px] h-full bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"></div>
              <div className="p-8 flex flex-col h-full">
                <div className="flex justify-between items-start mb-8">
                  {project.icon}
                  <div className="bg-primary/10 text-primary px-3 py-1 text-[10px] font-label font-bold uppercase tracking-widest rounded-sm">
                    {project.category}
                  </div>
                </div>
                <h3 className="text-xl font-headline font-bold mb-4">{project.title}</h3>
                <p className="text-on-surface-variant text-sm mb-8 flex-grow leading-relaxed">
                  {project.description}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[9px] font-label font-bold text-on-surface-variant border border-outline-variant/30 px-2 py-1 uppercase tracking-widest">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skillGroups = [
    {
      title: 'Languages',
      icon: <Code2 className="text-secondary" size={24} />,
      skills: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'C#', 'SQL', 'HTML5', 'CSS3', 'JSON']
    },
    {
      title: 'Frontend',
      icon: <Globe className="text-secondary" size={24} />,
      skills: ['React.js', 'Next.js', 'Redux Toolkit', 'Tailwind CSS', 'Material UI', 'Fluent UI', 'GSAP', 'Bootstrap']
    },
    {
      title: 'Backend & Middleware',
      icon: <Database className="text-secondary" size={24} />,
      skills: ['Node.js', 'Express.js', '.NET Core', 'Kafka', 'Socket.io', 'WebRTC', 'REST APIs']
    },
    {
      title: 'Cloud & DevOps',
      icon: <Cloud className="text-secondary" size={24} />,
      skills: ['Microsoft Azure (AKS, Functions, Logic Apps)', 'Docker', 'Kubernetes', 'CI/CD Pipelines (Azure DevOps)', 'GitHub Copilot']
    },
    {
      title: 'Databases',
      icon: <Database className="text-secondary" size={24} />,
      skills: ['MongoDB', 'PostgreSQL', 'SQL Server', 'Firebase', 'Cosmos DB']
    },
    {
      title: 'Testing',
      icon: <ShieldCheck className="text-secondary" size={24} />,
      skills: ['Selenium', 'Cypress', 'Playwright', 'Jest', 'JMeter']
    }
  ];

  return (
    <section id="skills" className="py-32 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-20 text-center">
          <h2 className="text-5xl font-headline font-bold tracking-[0.05em] mb-4">Technical Stack</h2>
          <p className="font-label text-on-surface-variant text-sm uppercase tracking-widest">Expertise across 4+ years of engineering</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-surface-container p-8 rounded-lg flex flex-col gap-6 hover:bg-surface-container-high transition-colors"
            >
              <div className="flex items-center gap-4">
                {group.icon}
                <h4 className="font-headline font-bold tracking-widest uppercase text-sm">{group.title}</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map(skill => (
                  <span 
                    key={skill} 
                    className="px-3 py-1 rounded-full bg-surface-variant text-on-surface-variant font-label text-[10px] uppercase tracking-wider"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Education = () => {
  return (
    <section id="education" className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-16">
          <h2 className="text-5xl font-headline font-bold tracking-[0.05em] mb-4">Education</h2>
          <div className="w-24 h-1 bg-primary"></div>
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-surface-container-high p-10 border-l-4 border-primary rounded-r-lg max-w-3xl"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="text-primary font-label text-xs uppercase tracking-widest mb-2">B Voc., Software Development</div>
              <h3 className="text-2xl font-headline font-bold mb-1">Guru Gobind Singh Indraprastha University</h3>
            </div>
            <span className="font-label text-sm text-on-surface-variant uppercase">Aug 2021</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Contact = () => {
  const contactDetails = [
    {
      icon: <Linkedin size={24} />,
      label: 'LinkedIn',
      value: 'suraj-kumar-52a1641b6',
      href: 'https://www.linkedin.com/in/suraj-kumar-kanth-552183197/'
    },
    {
      icon: <Mail size={24} />,
      label: 'Email',
      value: 'surajkumar2468369@gmail.com',
      href: 'mailto:surajkumar2468369@gmail.com'
    },
    {
      icon: <Phone size={24} />,
      label: 'Phone',
      value: '+91 8882838369',
      href: 'tel:+918882838369'
    }
  ];

  return (
    <section id="contact" className="py-32 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl font-headline font-bold">Let's build something together</h2>
              <p className="text-on-surface-variant text-lg leading-relaxed max-w-md">
                Open for architectural consultation, full-stack engineering opportunities, and collaborative AI research projects.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-on-surface-variant">
                <Globe size={20} className="text-primary" />
                <span>Bangalore, Karnataka</span>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            {contactDetails.map((detail) => (
              <a 
                key={detail.label}
                href={detail.href}
                target={detail.label !== 'Phone' ? "_blank" : undefined}
                rel={detail.label !== 'Phone' ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-6 p-8 rounded-2xl bg-surface-container-high border border-outline-variant/10 hover:border-primary/30 transition-all hover:bg-surface-container-highest"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  {detail.icon}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-on-surface-variant mb-1">{detail.label}</p>
                  <p className="text-xl font-headline font-bold text-on-surface group-hover:text-primary transition-colors">{detail.value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-neutral-950 w-full py-12 border-t border-neutral-800/15">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto px-8 gap-6">
        <span className="font-headline text-xs tracking-widest uppercase text-neutral-500">
          © 2024 Suraj Kumar. Built with Kinetic Precision.
        </span>
        <div className="flex gap-10">
          <a href="https://linkedin.com/in/suraj-kumar-52a1641b6" target="_blank" rel="noopener noreferrer" className="font-headline text-xs tracking-widest uppercase text-neutral-500 hover:text-primary transition-colors opacity-80 hover:opacity-100 flex items-center gap-2">
            <Linkedin size={14} /> LinkedIn
          </a>
          <a href="https://github.com/surajkumar2468369" target="_blank" rel="noopener noreferrer" className="font-headline text-xs tracking-widest uppercase text-neutral-500 hover:text-primary transition-colors opacity-80 hover:opacity-100 flex items-center gap-2">
            <Github size={14} /> GitHub
          </a>
          <a href="mailto:surajkumar2468369@gmail.com" className="font-headline text-xs tracking-widest uppercase text-neutral-500 hover:text-primary transition-colors opacity-80 hover:opacity-100 flex items-center gap-2">
            <Mail size={14} /> Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen selection:bg-primary selection:text-on-primary">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
