import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Database, 
  Server, 
  Layout, 
  Menu, 
  X, 
  ChevronRight,
  Terminal,
  Cpu
} from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Smooth scroll handler
  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Nav items
  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Skills', id: 'skills' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'projects' },
    { name: 'Contact', id: 'contact' },
  ];

  // Data Objects
  const projects = [
    {
      title: "Shopping Cart Web App",
      description: "A fully functional shopping cart system featuring server-side rendering, product listing, and cart management. Users can add items, update quantities, and calculate totals dynamically.",
      stack: ["Node.js", "Express.js", "MongoDB", "HBS", "HTML/CSS"],
      icon: <Layout className="w-8 h-8 text-blue-400" />,
      color: "from-blue-500/20 to-cyan-500/20"
    },
    {
      title: "Netflix UI Clone",
      description: "A modern, responsive replica of the Netflix user interface. It fetches dynamic movie data using the TMDB API and features smooth UI interactions and responsive layouts.",
      stack: ["React", "TMDB API", "JavaScript", "CSS"],
      icon: <Database className="w-8 h-8 text-red-500" />,
      color: "from-red-500/20 to-orange-500/20"
    },
    {
      title: "Food Recipe App",
      description: "A culinary browsing application allowing users to view instructions, ingredients, and prep times. Includes category filtering and a favorites system.",
      stack: ["React", "Node.js", "Express", "MongoDB", "REST API"],
      icon: <Server className="w-8 h-8 text-green-400" />,
      color: "from-green-500/20 to-emerald-500/20"
    }
  ];

  const skills = [
    { name: "MongoDB", category: "Database" },
    { name: "Express.js", category: "Backend" },
    { name: "React.js", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "JavaScript (ES6+)", category: "Language" },
    { name: "HTML5 & CSS3", category: "Frontend" },
    { name: "REST APIs", category: "Architecture" },
    { name: "Git & GitHub", category: "Tools" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30">
      
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0 cursor-pointer" onClick={() => scrollToSection('home')}>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                SK.
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.id)}
                    className="text-slate-300 hover:text-cyan-400 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-300 hover:text-white p-2"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className="text-slate-300 hover:text-cyan-400 block px-3 py-2 rounded-md text-base font-medium w-full text-left"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto flex flex-col items-center justify-center min-h-[80vh] text-center">
        <div className="inline-flex items-center px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-6 animate-fade-in-up">
          <Terminal size={14} className="mr-2" />
          MERN Stack Developer
        </div>
        
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
          Hi, I'm <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">Sreenand Krishna</span>
        </h1>
        
        <p className="max-w-2xl text-lg sm:text-xl text-slate-400 mb-10 leading-relaxed">
          I’m a developer passionate about creating modern and dynamic web applications. 
          With a background in BCA and hands-on MERN training, I enjoy turning complex ideas into clean, functional products.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a 
            href="https://github.com/sreenandkrishna" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center px-6 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium transition-all duration-300 border border-slate-700"
          >
            <Github size={20} className="mr-2" />
            GitHub
          </a>
          <a 
            href="https://www.linkedin.com/in/sreenand-krishna-517182389/" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-300 shadow-lg shadow-blue-500/25"
          >
            <Linkedin size={20} className="mr-2" />
            LinkedIn
          </a>
          <a 
            href="mailto:sreenandkrishnabr@gmail.com"
            className="flex items-center px-6 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium transition-all duration-300 border border-slate-700"
          >
            <Mail size={20} className="mr-2" />
            Email Me
          </a>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12 flex items-center">
            <Cpu className="mr-3 text-cyan-400" />
            Technical Arsenal
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div 
                key={index}
                className="group p-4 bg-slate-800 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400 text-xs font-mono uppercase tracking-wider">{skill.category}</span>
                  <Code2 size={16} className="text-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                  {skill.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-12 flex items-center">
          <Terminal className="mr-3 text-cyan-400" />
          Experience
        </h2>

        <div className="relative border-l-2 border-slate-800 ml-3 space-y-12">
          {/* Experience Item */}
          <div className="relative pl-8 sm:pl-12">
            {/* Dot */}
            <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-cyan-500 shadow-lg shadow-cyan-500/50"></div>
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-white">MERN Stack Trainee</h3>
                <h4 className="text-cyan-400 text-lg">Avodha Edutech</h4>
              </div>
              <span className="text-slate-400 font-mono text-sm mt-2 sm:mt-0 bg-slate-800 px-3 py-1 rounded-full w-fit">
                May 2025 – November 2025
              </span>
            </div>

            <p className="text-slate-300 mb-4 leading-relaxed">
              Completed an intensive 6-month MERN Stack training program focused on full-stack web development.
            </p>
            
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-start">
                <ChevronRight size={16} className="mt-1 mr-2 text-cyan-500 flex-shrink-0" />
                <span>Built real-world projects including a Shopping Cart App and a Netflix UI Clone.</span>
              </li>
              <li className="flex items-start">
                <ChevronRight size={16} className="mt-1 mr-2 text-cyan-500 flex-shrink-0" />
                <span>Gained hands-on experience in React, Node.js, Express.js, MongoDB, and REST APIs.</span>
              </li>
              <li className="flex items-start">
                <ChevronRight size={16} className="mt-1 mr-2 text-cyan-500 flex-shrink-0" />
                <span>Mastered modern deployment workflows and server architecture.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12 flex items-center">
            <Layout className="mr-3 text-cyan-400" />
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-900/20 flex flex-col"
              >
                {/* Project Header/Image Placeholder */}
                <div className={`h-40 bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                  <div className="p-4 bg-slate-950/30 backdrop-blur-sm rounded-full">
                    {project.icon}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-slate-400 mb-6 text-sm leading-relaxed flex-grow">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.stack.map((tech, i) => (
                      <span 
                        key={i} 
                        className="px-2 py-1 text-xs font-medium rounded bg-slate-700 text-cyan-300 border border-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-white mb-6">Let's Build Something Together</h2>
        <p className="text-slate-400 mb-10 text-lg">
          I'm currently looking for new opportunities as a MERN Stack Developer. 
          Whether you have a question or just want to say hi, my inbox is always open.
        </p>
        
        <a 
          href="mailto:sreenandkrishnabr@gmail.com"
          className="inline-flex items-center px-8 py-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-lg transition-all duration-300 shadow-lg shadow-cyan-500/25 transform hover:-translate-y-1"
        >
          <Mail size={24} className="mr-3" />
          Say Hello
        </a>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Sreenand Krishna BR. Built with React & Tailwind CSS.</p>
      </footer>

    </div>
  );
};

export default Portfolio;