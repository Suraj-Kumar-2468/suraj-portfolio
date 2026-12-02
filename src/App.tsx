/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { 
  Download,
  Menu,
  X,
  ArrowRight,
  ShieldCheck, 
  Box, 
  Settings, 
  Database,
  BrainCircuit,
  Sparkles,
  Cpu,
  Layers,
  Terminal,
  Code2, 
  Globe, 
  Cloud, 
  Linkedin,
  Mail,
  Phone,
  Github
} from 'lucide-react';
import { content } from './content';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-effect py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
        <span className="text-xl font-headline font-bold tracking-[0.1em] text-primary">{content.personal.name}</span>
        
        <div className="hidden md:flex gap-8 items-center">
          {content.navbar.links.map((link) => (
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
            href={content.personal.cvLink}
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
          {content.navbar.links.map((link) => (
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
            href={content.personal.cvLink}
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
            {content.hero.tagline}
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-headline font-bold tracking-tight text-white leading-[0.9] py-4">
            {content.hero.title}
          </h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-on-surface-variant max-w-4xl font-light leading-relaxed mx-auto"
        >
          {content.hero.description}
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
  return (
    <section id="experience" className="py-32 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
          <h2 className="text-5xl font-headline font-bold tracking-[0.05em]">{content.experience.title}</h2>
          <p className="font-label text-on-surface-variant max-w-xs text-sm uppercase tracking-widest leading-loose">
            {content.experience.subtitle}
          </p>
        </div>

        <div className="space-y-16">
          {content.experience.items.map((exp, index) => (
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
  const getIcon = (category: string) => {
    switch (category) {
      case 'Security': return <ShieldCheck className="text-primary" size={40} />;
      case 'Graphics': return <Box className="text-primary" size={40} />;
      case 'Cloud': return <Settings className="text-primary" size={40} />;
      case 'AI': return <BrainCircuit className="text-primary" size={40} />;
      case 'Analytics': return <Database className="text-primary" size={40} />;
      case 'Real-time': return <BrainCircuit className="text-primary" size={40} />;
      default: return <Code2 className="text-primary" size={40} />;
    }
  };

  return (
    <section id="projects" className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-24">
          <h2 className="text-5xl font-headline font-bold tracking-[0.05em] mb-4">{content.projects.title}</h2>
          <div className="w-24 h-1 bg-primary"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.projects.items.map((project, index) => (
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
                  {getIcon(project.category)}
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
  const getIcon = (title: string) => {
    if (title.includes('AI') || title.includes('Agentic')) return <Sparkles className="text-secondary" size={24} />;
    if (title.includes('Language')) return <Code2 className="text-secondary" size={24} />;
    if (title.includes('Frontend')) return <Globe className="text-secondary" size={24} />;
    if (title.includes('Backend') || title.includes('Communication')) return <Database className="text-secondary" size={24} />;
    if (title.includes('Cloud') || title.includes('DevOps')) return <Cloud className="text-secondary" size={24} />;
    if (title.includes('Database')) return <Database className="text-secondary" size={24} />;
    if (title.includes('Observability') || title.includes('Tools')) return <Terminal className="text-secondary" size={24} />;
    if (title.includes('Architecture') || title.includes('Methodology')) return <Layers className="text-secondary" size={24} />;
    if (title.includes('Testing')) return <ShieldCheck className="text-secondary" size={24} />;
    return <Cpu className="text-secondary" size={24} />;
  };

  return (
    <section id="skills" className="py-32 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-20 text-center">
          <h2 className="text-5xl font-headline font-bold tracking-[0.05em] mb-4">{content.skills.title}</h2>
          <p className="font-label text-on-surface-variant text-sm uppercase tracking-widest">{content.skills.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.skills.groups.map((group, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-surface-container p-8 rounded-lg flex flex-col gap-6 hover:bg-surface-container-high transition-all duration-300 border border-outline-variant/10 hover:border-outline-variant/30"
            >
              <div className="flex items-center gap-4">
                {getIcon(group.title)}
                <h4 className="font-headline font-bold tracking-widest uppercase text-sm">{group.title}</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map(skill => (
                  <span 
                    key={skill} 
                    className="px-3 py-1 rounded-full bg-surface-variant text-on-surface-variant font-label text-[10px] uppercase tracking-wider border border-outline-variant/20"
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
          <h2 className="text-5xl font-headline font-bold tracking-[0.05em] mb-4">{content.education.title}</h2>
          <div className="w-24 h-1 bg-primary"></div>
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-surface-container-high p-10 border-l-4 border-primary rounded-r-lg max-w-3xl"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
            <div>
              <div className="text-primary font-label text-xs uppercase tracking-widest mb-2">{content.education.degree}</div>
              <h3 className="text-2xl font-headline font-bold mb-1">{content.education.university}</h3>
              <p className="text-sm text-on-surface-variant">{content.education.location}</p>
            </div>
            <span className="font-label text-sm text-on-surface-variant uppercase">{content.education.period}</span>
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
      value: content.personal.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '').replace(/\/$/, ''),
      href: content.personal.linkedin
    },
    {
      icon: <Mail size={24} />,
      label: 'Email',
      value: content.personal.email,
      href: `mailto:${content.personal.email}`
    },
    {
      icon: <Phone size={24} />,
      label: 'Phone',
      value: content.personal.phone,
      href: `tel:${content.personal.phone.replace(/\s+/g, '')}`
    }
  ];

  return (
    <section id="contact" className="py-32 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-headline font-bold">{content.contact.title}</h2>
              <p className="text-on-surface-variant text-lg leading-relaxed max-w-md">
                {content.contact.description}
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-on-surface-variant">
                <Globe size={20} className="text-primary" />
                <span>{content.personal.location}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6">
            {contactDetails.map((detail) => (
              <a 
                key={detail.label}
                href={detail.href}
                target={detail.label !== 'Phone' ? "_blank" : undefined}
                rel={detail.label !== 'Phone' ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-4 sm:gap-6 p-6 sm:p-8 rounded-2xl bg-surface-container-high border border-outline-variant/10 hover:border-primary/30 transition-all hover:bg-surface-container-highest"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform flex-shrink-0">
                  {detail.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-xs uppercase tracking-widest text-on-surface-variant mb-1">{detail.label}</p>
                  <p className="text-base sm:text-xl font-headline font-bold text-on-surface group-hover:text-primary transition-colors truncate">{detail.value}</p>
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
        <span className="font-headline text-xs tracking-widest uppercase text-neutral-500 text-center md:text-left">
          {content.footer.copyright}
        </span>
        <div className="flex gap-6 sm:gap-10">
          <a href={content.personal.linkedin} target="_blank" rel="noopener noreferrer" className="font-headline text-xs tracking-widest uppercase text-neutral-500 hover:text-primary transition-colors opacity-80 hover:opacity-100 flex items-center gap-2">
            <Linkedin size={14} /> LinkedIn
          </a>
          <a href={content.personal.github} target="_blank" rel="noopener noreferrer" className="font-headline text-xs tracking-widest uppercase text-neutral-500 hover:text-primary transition-colors opacity-80 hover:opacity-100 flex items-center gap-2">
            <Github size={14} /> GitHub
          </a>
          <a href={`mailto:${content.personal.email}`} className="font-headline text-xs tracking-widest uppercase text-neutral-500 hover:text-primary transition-colors opacity-80 hover:opacity-100 flex items-center gap-2">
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
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
