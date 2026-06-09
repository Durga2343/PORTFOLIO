import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { API_BASE_URL } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  MapPin, 
  ExternalLink, 
  Code2, 
  Sparkles,
  ArrowRight,
  Briefcase,
  Layers,
  PhoneCall,
  Loader,
  AlertCircle,
  Sun,
  Moon,
  ChevronDown,
  Award,
  Trophy,
  Download,
  FileText,
  CheckCircle,
  Calendar
} from 'lucide-react';
import ParticleBackground from '../components/ParticleBackground';
import GlassCard from '../components/GlassCard';

export const PublicPortfolio = () => {
  const { username } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [theme, setTheme] = useState(localStorage.getItem('public-theme') || 'dark');
  const [activeCert, setActiveCert] = useState(null); // for lightbox
const [activeAch, setActiveAch] = useState(null); // achievement proof lightbox

  // Apply public theme toggles
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('public-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('public-theme', 'light');
    }
  }, [theme]);

  useEffect(() => {
    const fetchPublicPortfolio = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/portfolio/public/${username}`);
        const data = await response.json();
        
        if (data.success) {
          setPortfolio(data.data);
        } else {
          setError(data.message || 'Portfolio not found');
        }
      } catch (err) {
        console.error('Error fetching public portfolio:', err);
        setError('Connection error with backend server');
      } finally {
        setLoading(false);
      }
    };

    fetchPublicPortfolio();
  }, [username]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030014] flex flex-col items-center justify-center gap-4">
        <Loader size={36} className="animate-spin text-purple-500" />
        <span className="text-sm font-semibold text-purple-400/80 tracking-widest uppercase animate-pulse">Syncing Profile...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#030014] text-white flex flex-col items-center justify-center p-6 text-center">
        <ParticleBackground />
        <GlassCard className="p-8 max-w-md" glowEffect={true}>
          <AlertCircle size={40} className="text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Portfolio Unreachable</h2>
          <p className="text-sm text-white/60 mb-6">{error}</p>
          <Link 
            to="/" 
            className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-purple-600 hover:bg-purple-500 transition-all inline-block"
          >
            Back to Home
          </Link>
        </GlassCard>
      </div>
    );
  }

  const { personalInfo, skills, tools, projects, experience, certifications, achievements, socialLinks, customization } = portfolio;
  const accentColor = customization?.themeColor || '#6D28D9';
  const isMinimal = customization?.templateStyle === 'minimalist';
  const avatarUrl = personalInfo?.avatarUrl
    ? (personalInfo.avatarUrl.startsWith('http') ? personalInfo.avatarUrl : `http://localhost:5000${personalInfo.avatarUrl}`)
    : '';

  // CSS variables mapping brand accents
  const brandVariables = {
    '--brand-color': accentColor,
    '--brand-glow': `${accentColor}33`,
    '--brand-glow-lg': `${accentColor}55`,
    '--brand-glow-xl': `${accentColor}15`,
  };

  // Framer Motion Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  return (
    <div 
      className="min-h-screen bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text transition-all duration-500 relative selection:bg-purple-500/30 overflow-x-hidden"
      style={brandVariables}
    >
      {/* Interactive Canvas Particles */}
      <ParticleBackground />

      {/* Dynamic Theme Glow Blobs in the Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full blur-[150px] -z-20 opacity-30 dark:opacity-20 pointer-events-none bg-gradient-to-tr from-purple-600 to-indigo-600 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full blur-[150px] -z-20 opacity-20 dark:opacity-15 pointer-events-none bg-gradient-to-br from-indigo-500 to-pink-500" />
      <div 
        className="absolute top-[40%] left-[20%] w-[35vw] h-[35vw] rounded-full blur-[180px] -z-20 opacity-15 pointer-events-none"
        style={{ backgroundColor: accentColor }}
      />

      {/* Dynamic Stylesheet injection */}
      <style>{`
        .brand-text { color: var(--brand-color); }
        .brand-border { border-color: var(--brand-color); }
        .brand-bg { background-color: var(--brand-color); }
        
        .brand-glow-border:hover { 
          border-color: var(--brand-color); 
          box-shadow: 0 0 15px var(--brand-glow); 
        }
        
        .brand-glow-btn {
          background-color: var(--brand-color);
          box-shadow: 0 4px 14px var(--brand-glow);
        }
        .brand-glow-btn:hover {
          background-color: var(--brand-color);
          filter: brightness(1.15);
          box-shadow: 0 6px 20px var(--brand-glow-lg);
          transform: translateY(-2px);
        }
        .brand-glow-btn:active {
          transform: translateY(0);
        }
        
        .timeline-dot { 
          background-color: var(--brand-color); 
          box-shadow: 0 0 10px var(--brand-color); 
        }
        .timeline-line {
          background: linear-gradient(to bottom, var(--brand-color), rgba(109, 40, 217, 0.1));
        }
        
        .brand-glow-card {
          border-color: rgba(255, 255, 255, 0.08);
        }
        .dark .brand-glow-card:hover {
          border-color: var(--brand-color);
          box-shadow: 0 0 25px var(--brand-glow-xl);
        }

        /* Ripple click effect */
        .ripple-btn {
          position: relative;
          overflow: hidden;
        }
        .ripple-btn::after {
          content: '';
          position: absolute;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255,255,255,0.25);
          transform: translate(-50%, -50%);
          pointer-events: none;
          transition: width 0.4s ease, height 0.4s ease, opacity 0.4s ease;
          opacity: 0;
        }
        .ripple-btn:active::after {
          width: 250px;
          height: 250px;
          opacity: 1;
          transition: 0s;
        }

        /* Achievement shimmer */
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .ach-shimmer {
          background: linear-gradient(90deg, var(--brand-glow) 0%, var(--brand-color) 50%, var(--brand-glow) 100%);
          background-size: 200% auto;
          animation: shimmer 3s linear infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Resume button pulse */
        @keyframes resume-pulse {
          0%, 100% { box-shadow: 0 0 0 0 var(--brand-glow); }
          50% { box-shadow: 0 0 0 8px transparent; }
        }
        .resume-btn {
          animation: resume-pulse 2.5s ease infinite;
        }

        /* Cert card click zoom */
        .cert-clickable {
          cursor: pointer;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .cert-clickable:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 20px 60px var(--brand-glow-lg);
        }
        .cert-clickable:active {
          transform: scale(0.97);
        }
      `}</style>

      {/* Global Headers Floating Nav Panel */}
      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3.5 rounded-full border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card backdrop-blur-md shadow-lg max-w-2xl w-[95%] sm:w-auto flex items-center justify-between sm:gap-8"
      >
        <ul className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-bold text-light-text/75 dark:text-dark-text/75">
          <li><a href="#hero" className="hover:brand-text transition-all">Home</a></li>
          {skills?.length > 0 && <li><a href="#skills" className="hover:brand-text transition-all">Skills</a></li>}
          {experience?.length > 0 && <li><a href="#experience" className="hover:brand-text transition-all">Timeline</a></li>}
          {projects?.length > 0 && <li><a href="#projects" className="hover:brand-text transition-all">Projects</a></li>}
          {(certifications?.length > 0 || achievements?.length > 0) && <li><a href="#credentials" className="hover:brand-text transition-all">Awards</a></li>}
          <li><a href="#contact" className="hover:brand-text transition-all">Contact</a></li>
        </ul>
        <div className="flex items-center gap-3">
          <div className="h-4 w-px bg-light-border dark:bg-dark-border hidden sm:block" />
          {/* Resume Download Button */}
          {personalInfo?.resumeUrl && (
            <motion.a
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              href={`http://localhost:5000${personalInfo.resumeUrl}`}
              download
              target="_blank"
              rel="noreferrer"
              className="resume-btn ripple-btn hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold text-white brand-glow-btn cursor-pointer"
              title="Download Resume"
            >
              <FileText size={13} />
              <span>Resume</span>
              <Download size={11} />
            </motion.a>
          )}
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-full bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border text-light-text dark:text-dark-text hover:brand-text transition-all cursor-pointer"
            aria-label="Toggle Public Theme"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </motion.nav>

      {/* SECTION 1: HERO CONTAINER */}
      <section id="hero" className="min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 relative select-none">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl w-full text-center space-y-8"
        >
          {/* Avatar and Glowing Rings */}
          <motion.div variants={itemVariants} className="relative w-28 h-28 sm:w-36 sm:h-36 mx-auto">
            <div className="absolute inset-0 rounded-full border-2 brand-border animate-pulse opacity-20 scale-110" />
            <div className="absolute inset-0 rounded-full border border-dashed brand-border animate-spin opacity-30 duration-[8000ms] scale-125" />
            {avatarUrl ? (
              <img 
                src={avatarUrl} 
                alt={personalInfo?.fullName} 
                className="w-full h-full rounded-full object-cover border-[3px] brand-border shadow-2xl relative z-10 hover:rotate-2 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full rounded-full border-[3px] brand-border bg-light-card dark:bg-dark-card flex items-center justify-center relative z-10 shadow-2xl">
                <Code2 size={46} className="brand-text" />
              </div>
            )}
          </motion.div>

          {/* Sparkles availability chip */}
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-primary-glow border border-primary-light/20 text-primary dark:text-primary-light animate-pulse-slow">
              <Sparkles size={12} />
              Open to Opportunities
            </div>
          </motion.div>

          {/* Name & Title */}
          <motion.div variants={itemVariants} className="space-y-3">
            <h1 className="text-4xl sm:text-7xl font-extrabold tracking-tight">
              Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-light-text dark:from-dark-text via-purple-500 to-indigo-500" style={{ backgroundImage: `linear-gradient(to right, var(--brand-color), #8B5CF6, #EC4899)` }}>{personalInfo?.fullName}</span>
            </h1>
            <h2 className="text-xl sm:text-3xl font-bold text-light-text/70 dark:text-dark-text/70">
              {personalInfo?.title}
            </h2>
          </motion.div>

          {/* Location Chip */}
          {personalInfo?.location && (
            <motion.div variants={itemVariants} className="flex items-center justify-center gap-1.5 text-sm text-light-text/60 dark:text-dark-text/60 font-semibold bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border px-4 py-1.5 rounded-full w-fit mx-auto shadow-sm">
              <MapPin size={16} className="brand-text animate-bounce" />
              <span>{personalInfo.location}</span>
            </motion.div>
          )}

          {/* Bio text */}
          <motion.p 
            variants={itemVariants} 
            className="text-base sm:text-xl text-light-text/80 dark:text-dark-text/80 max-w-2xl mx-auto leading-relaxed"
          >
            {personalInfo?.bio}
          </motion.p>

          {/* CTA Group */}
          <motion.div variants={itemVariants} className="flex justify-center gap-4 pt-4">
            <a 
              href="#contact" 
              className="px-8 py-3.5 rounded-xl font-bold text-white transition-all text-sm flex items-center gap-1.5 brand-glow-btn cursor-pointer"
            >
              <span>Get In Touch</span>
              <ArrowRight size={16} />
            </a>
            {projects?.length > 0 && (
              <a 
                href="#projects" 
                className="px-8 py-3.5 rounded-xl font-bold text-light-text dark:text-dark-text border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:bg-light-bg/40 dark:hover:bg-dark-bg/40 transition-all text-sm cursor-pointer"
              >
                View Showcase
              </a>
            )}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 flex flex-col items-center gap-1.5 text-[10px] uppercase font-bold tracking-widest text-light-text/40 dark:text-dark-text/40 pointer-events-none"
        >
          <ChevronDown size={14} className="animate-bounce brand-text" />
          <span>Scroll Details</span>
        </motion.div>
      </section>

      {/* SECTION 2: SKILLS DIRECTORY */}
      {skills?.length > 0 && (
        <section id="skills" className="py-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto scroll-mt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-16 space-y-2"
          >
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Technical Core</h2>
            <p className="text-sm text-light-text/60 dark:text-dark-text/60 max-w-md mx-auto">Technologies and languages I work with to bring products to life.</p>
            <div className="w-16 h-1 brand-bg mx-auto rounded-full" />
          </motion.div>

          <GlassCard className="p-8 sm:p-12 relative overflow-hidden" glowEffect={true}>
            <div className="absolute top-[-30px] right-[-30px] w-24 h-24 rounded-full blur-2xl opacity-10 brand-bg" />
            <div className="flex flex-wrap gap-4.5 justify-center">
              {skills.map((skill, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  viewport={{ once: true }}
                  className="px-6 py-3.5 rounded-2xl border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/25 text-sm sm:text-base font-semibold tracking-wide transition-all brand-glow-border cursor-default shadow-sm hover:shadow-md"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
            
            {/* Tools Section below skills */}
            {tools?.length > 0 && (
              <div className="mt-10 pt-8 border-t border-light-border/40 dark:border-dark-border/40">
                <h3 className="text-xl font-bold text-center mb-6 text-light-text/80 dark:text-dark-text/80">Tools & Platforms</h3>
                <div className="flex flex-wrap gap-6 justify-center">
                  {tools.map((tool, idx) => {
                    const toolImg = tool.logoUrl
                      ? (tool.logoUrl.startsWith('http') ? tool.logoUrl : `http://localhost:5000${tool.logoUrl}`)
                      : '';
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -5, scale: 1.05 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center gap-2 group"
                      >
                        <div className="w-14 h-14 rounded-2xl bg-light-bg/50 dark:bg-dark-bg/40 border border-light-border dark:border-dark-border flex items-center justify-center p-2.5 shadow-sm group-hover:border-primary/50 transition-all brand-glow-border">
                          {toolImg ? (
                            <img src={toolImg} alt={tool.name} className="w-full h-full object-contain filter group-hover:drop-shadow-md transition-all" />
                          ) : (
                            <span className="text-[10px] font-bold text-light-text/30 dark:text-dark-text/30 text-center leading-none">{tool.name.slice(0, 3).toUpperCase()}</span>
                          )}
                        </div>
                        <span className="text-xs font-semibold text-light-text/70 dark:text-dark-text/70">{tool.name}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}
          </GlassCard>
        </section>
      )}

      {/* SECTION 3: WORK HISTORY EXPERIENCE */}
      {experience?.length > 0 && (
        <section id="experience" className="py-32 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto scroll-mt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-20 space-y-2"
          >
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Professional Path</h2>
            <p className="text-sm text-light-text/60 dark:text-dark-text/60 max-w-md mx-auto">A timeline of my professional work history and engineering roles.</p>
            <div className="w-16 h-1 brand-bg mx-auto rounded-full" />
          </motion.div>

          <div className="relative pl-8 sm:pl-12 border-l-2 timeline-line space-y-16 max-w-2xl mx-auto">
            {experience.map((exp, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ x: 8 }}
                viewport={{ once: true, margin: '-100px' }}
                className="relative group"
              >
                {/* Glowing Dot on Line */}
                <div className="absolute w-4 h-4 rounded-full -left-[41px] sm:-left-[51px] top-2 timeline-dot transition-transform duration-300 group-hover:scale-125" />

                <GlassCard className="p-6 sm:p-8 brand-glow-card" hoverEffect={true}>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3.5 mb-4">
                    <div>
                      <h3 className="text-xl font-bold flex items-center gap-2 text-light-text dark:text-dark-text">
                        <Briefcase size={18} className="brand-text shrink-0" />
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-primary dark:text-primary-light mt-1">
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-xs font-bold px-3 py-1.5 rounded-lg bg-light-bg dark:bg-dark-bg/40 border border-light-border dark:border-dark-border w-fit shrink-0 font-mono">
                      {exp.startDate} – {exp.endDate}
                    </span>
                  </div>
                  <p className="text-sm text-light-text/75 dark:text-dark-text/75 leading-relaxed pl-1 pt-2 border-t border-light-border/50 dark:border-dark-border/40">
                    {exp.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 4: SHOWCASE PROJECTS */}
      {projects?.length > 0 && (
        <section id="projects" className="py-32 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto scroll-mt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-20 space-y-2"
          >
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Feature Projects</h2>
            <p className="text-sm text-light-text/60 dark:text-dark-text/60 max-w-md mx-auto">Some highlights of applications and interfaces I have architected.</p>
            <div className="w-16 h-1 brand-bg mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((proj, idx) => {
              const projImg = proj.imageUrl
                ? (proj.imageUrl.startsWith('http') ? proj.imageUrl : `http://localhost:5000${proj.imageUrl}`)
                : '';
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -8 }}
                  viewport={{ once: true, margin: '-80px' }}
                >
                  <GlassCard className="overflow-hidden h-full flex flex-col justify-between brand-glow-card" hoverEffect={true}>
                    <div>
                      {projImg ? (
                        <div className="w-full h-52 overflow-hidden border-b border-light-border dark:border-dark-border relative group">
                          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                          <img 
                            src={projImg} 
                            alt={proj.title} 
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
                          />
                        </div>
                      ) : (
                        <div className="w-full h-48 bg-light-bg/50 dark:bg-dark-bg/25 border-b border-light-border dark:border-dark-border flex items-center justify-center text-light-text/30 dark:text-dark-text/30">
                          <Layers size={40} className="brand-text opacity-70" />
                        </div>
                      )}
                      
                      <div className="p-6 space-y-4">
                        <h3 className="text-2xl font-bold tracking-tight">{proj.title}</h3>
                        <p className="text-sm text-light-text/70 dark:text-dark-text/70 leading-relaxed">
                          {proj.description}
                        </p>

                        {proj.technologies && proj.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-2 pt-2">
                            {proj.technologies.map((tech, idx) => (
                              <span 
                                key={idx} 
                                className="text-[10px] px-2.5 py-1 rounded-md bg-light-bg/70 dark:bg-dark-bg/50 border border-light-border dark:border-dark-border font-bold text-light-text/80 dark:text-dark-text/80"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2 flex gap-6">
                      {proj.demoLink && (
                        <a 
                          href={proj.demoLink} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center gap-1.5 text-xs font-bold text-primary dark:text-primary-light hover:brand-text hover:underline transition-all"
                        >
                          <ExternalLink size={15} />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {proj.githubLink && (
                        <a 
                          href={proj.githubLink} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center gap-1.5 text-xs font-bold text-light-text/50 dark:text-dark-text/50 hover:brand-text hover:underline transition-all"
                        >
                          <Github size={15} />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION 5: CERTIFICATIONS & ACHIEVEMENTS */}
      {(certifications?.length > 0 || achievements?.length > 0) && (
        <section id="credentials" className="py-32 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto scroll-mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center mb-20 space-y-2"
          >
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Credentials & Wins</h2>
            <p className="text-sm text-light-text/60 dark:text-dark-text/60 max-w-md mx-auto">Certifications earned and milestones achieved along the journey.</p>
            <div className="w-16 h-1 brand-bg mx-auto rounded-full" />
          </motion.div>

          {/* Certifications Grid */}
          {certifications?.length > 0 && (
            <div className="mb-20">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-10"
              >
                <Award size={22} className="brand-text" />
                <h3 className="text-2xl font-extrabold">Certifications</h3>
                <div className="flex-1 h-px bg-light-border dark:bg-dark-border" />
                <span className="text-xs font-bold px-2.5 py-1 rounded-full brand-bg text-white">{certifications.length}</span>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {certifications.map((cert, idx) => {
                  const certImg = cert.imageUrl
                    ? (cert.imageUrl.startsWith('http') ? cert.imageUrl : `http://localhost:5000${cert.imageUrl}`)
                    : '';
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.85, y: 30 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      whileHover={{ scale: 1.03, y: -5, boxShadow: `0 15px 30px ${accentColor}33` }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ delay: idx * 0.08 }}
                      className="cert-clickable rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card overflow-hidden relative"
                      onClick={() => certImg && setActiveCert(cert)}
                      title={certImg ? 'Click to view certificate' : cert.title}
                    >
                      {/* Glow blob */}
                      <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-10 brand-bg pointer-events-none" />

                      {/* Certificate thumbnail or placeholder */}
                      <div className="w-full h-40 overflow-hidden border-b border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/25 flex items-center justify-center relative">
                        {certImg ? (
                          <>
                            <img
                              src={certImg}
                              alt={cert.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            {/* Click-to-open overlay */}
                            <div className="absolute inset-0 bg-black/0 hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 hover:opacity-100">
                              <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-2 flex items-center gap-2 text-white text-xs font-bold">
                                <ExternalLink size={13} />
                                View Certificate
                              </div>
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-light-text/30 dark:text-dark-text/30">
                            <Award size={36} className="brand-text opacity-50" />
                            <span className="text-[10px] font-semibold">No image uploaded</span>
                          </div>
                        )}
                      </div>

                      {/* Info row */}
                      <div className="p-4">
                        <h4 className="font-bold text-sm leading-snug line-clamp-1">{cert.title}</h4>
                        {cert.issuer && <p className="text-xs brand-text font-semibold mt-0.5 truncate">{cert.issuer}</p>}
                        <div className="flex items-center justify-between mt-3">
                          {cert.date && (
                            <span className="flex items-center gap-1.5 text-[10px] font-bold text-light-text/50 dark:text-dark-text/50">
                              <Calendar size={11} />
                              {cert.date}
                            </span>
                          )}
                          {certImg && (
                            <span className="text-[10px] font-bold brand-text flex items-center gap-1">
                              <ExternalLink size={10} /> Click to open
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Achievements */}
          {achievements?.length > 0 && (
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-10"
              >
                <Trophy size={22} className="text-yellow-400" />
                <h3 className="text-2xl font-extrabold">Achievements</h3>
                <div className="flex-1 h-px bg-light-border dark:bg-dark-border" />
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-yellow-500/20 text-yellow-400">{achievements.length}</span>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {achievements.map((ach, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.02, y: -3 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <GlassCard className="p-6 flex items-start gap-5 brand-glow-card relative overflow-hidden" hoverEffect={true} onClick={() => ach.proofImageUrl && setActiveAch(ach)}>
                      <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-5 bg-yellow-400" />
                      <motion.div
                        whileHover={{ rotate: [0, -10, 10, -5, 0], scale: 1.2 }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl shrink-0 select-none"
                      >
                        {ach.icon || '🏆'}
                      </motion.div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-extrabold text-base leading-tight ach-shimmer">{ach.title}</h4>
                        {ach.description && (
                          <p className="text-sm text-light-text/65 dark:text-dark-text/65 mt-2 leading-relaxed">{ach.description}</p>
                        )}
                        {ach.date && (
                          <span className="inline-flex items-center gap-1.5 mt-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
                            <Calendar size={10} />
                            {ach.date}
                          </span>
                        )}
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* SECTION 5: CONTACT FOOTER CARD */}
      <section id="contact" className="py-32 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto scroll-mt-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16 space-y-2"
        >
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Let's Connect</h2>
          <p className="text-sm text-light-text/60 dark:text-dark-text/60 max-w-md mx-auto">Get in touch to collaborate, discuss open positions, or just chat.</p>
          <div className="w-16 h-1 brand-bg mx-auto rounded-full" />
        </motion.div>

        <GlassCard className="p-8 sm:p-12 text-center max-w-2xl mx-auto relative overflow-hidden" glowEffect={true}>
          <div className="absolute bottom-[-40px] left-[-40px] w-32 h-32 rounded-full blur-3xl opacity-10 brand-bg" />
          <div className="p-4 rounded-full bg-primary-glow text-primary dark:text-primary-light w-fit mx-auto mb-6">
            <PhoneCall size={32} className="brand-text animate-pulse" />
          </div>
          
          <h3 className="text-2xl font-bold mb-3">Start A Conversation</h3>
          <p className="text-sm sm:text-base text-light-text/75 dark:text-dark-text/75 max-w-md mx-auto leading-relaxed mb-8">
            My inbox is always open. Feel free to shoot me an email, and I will get back to you as soon as possible!
          </p>

          {socialLinks?.email && (
            <motion.a 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href={`mailto:${socialLinks.email}`}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white transition-all text-sm brand-glow-btn mb-10 cursor-pointer"
            >
              <Mail size={18} />
              <span>{socialLinks.email}</span>
            </motion.a>
          )}

          <div className="flex justify-center gap-6 border-t border-light-border/60 dark:border-dark-border/40 pt-8 text-light-text/60 dark:text-dark-text/60">
            {socialLinks?.github && (
              <motion.a 
                whileHover={{ y: -3, scale: 1.1 }} 
                href={socialLinks.github} 
                target="_blank" 
                rel="noreferrer" 
                className="hover:brand-text transition-all bg-light-bg dark:bg-dark-bg/50 border border-light-border dark:border-dark-border p-3.5 rounded-full"
              >
                <Github size={20} />
              </motion.a>
            )}
            {socialLinks?.linkedin && (
              <motion.a 
                whileHover={{ y: -3, scale: 1.1 }} 
                href={socialLinks.linkedin} 
                target="_blank" 
                rel="noreferrer" 
                className="hover:brand-text transition-all bg-light-bg dark:bg-dark-bg/50 border border-light-border dark:border-dark-border p-3.5 rounded-full"
              >
                <Linkedin size={20} />
              </motion.a>
            )}
            {socialLinks?.twitter && (
              <motion.a 
                whileHover={{ y: -3, scale: 1.1 }} 
                href={socialLinks.twitter} 
                target="_blank" 
                rel="noreferrer" 
                className="hover:brand-text transition-all bg-light-bg dark:bg-dark-bg/50 border border-light-border dark:border-dark-border p-3.5 rounded-full"
              >
                <Twitter size={20} />
              </motion.a>
            )}
          </div>
        </GlassCard>
      </section>

      {/* Footer copyright */}
      <footer className="py-12 border-t border-light-border/60 dark:border-dark-border/40 text-center text-xs text-light-text/45 dark:text-dark-text/45 font-semibold">
        <p>© {new Date().getFullYear()} {personalInfo?.fullName || username}. Generated via PortfoliUp.</p>
      </footer>

      {/* ===== LIGHTBOX MODALS ===== */}
      <AnimatePresence>
        {activeCert && (() => {
          const certImg = activeCert.imageUrl
            ? (activeCert.imageUrl.startsWith('http') ? activeCert.imageUrl : `http://localhost:5000${activeCert.imageUrl}`)
            : '';
          return (
            <motion.div
              key="cert-lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-8"
              style={{ background: 'rgba(3,0,20,0.92)', backdropFilter: 'blur(16px)' }}
              onClick={() => setActiveCert(null)}
            >
              <motion.div
                initial={{ scale: 0.7, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 30 }}
                transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                className="relative max-w-4xl w-full flex flex-col rounded-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
                style={{ boxShadow: `0 0 100px ${accentColor}55, 0 25px 80px rgba(0,0,0,0.8)`, border: `1px solid ${accentColor}33` }}
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between px-5 py-4 bg-[#0d0d1f] border-b border-white/10">
                  <div className="min-w-0 flex-1 pr-4">
                    <h3 className="font-extrabold text-white text-base truncate">{activeCert.title}</h3>
                    {activeCert.issuer && (
                      <p className="text-xs font-semibold mt-0.5 truncate" style={{ color: accentColor }}>
                        {activeCert.issuer}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={certImg}
                      target="_blank"
                      rel="noreferrer"
                      className="ripple-btn flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white brand-glow-btn"
                    >
                      <ExternalLink size={13} />
                      Open Full
                    </motion.a>
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setActiveCert(null)}
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-red-500/70 flex items-center justify-center text-white transition-all font-bold text-base"
                      aria-label="Close"
                    >
                      ✕
                    </motion.button>
                  </div>
                </div>

                {/* Certificate Image */}
                <div className="bg-[#07071a] flex items-center justify-center p-6 min-h-[50vh]">
                  <motion.img
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1, duration: 0.3 }}
                    src={certImg}
                    alt={activeCert.title}
                    className="max-w-full max-h-[65vh] object-contain rounded-xl"
                    style={{ boxShadow: `0 8px 60px ${accentColor}44` }}
                  />
                </div>

                {/* Footer bar */}
                <div className="flex items-center justify-between px-5 py-3 bg-[#0d0d1f] border-t border-white/10">
                  {activeCert.date ? (
                    <span className="flex items-center gap-1.5 text-xs text-white/50 font-semibold">
                      <Calendar size={12} />
                      Issued: {activeCert.date}
                    </span>
                  ) : <span />}
                  <span className="text-[11px] text-white/30">Click outside to close</span>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
      <AnimatePresence>
        {activeAch && (() => {
          const achImg = activeAch.proofImageUrl
            ? (activeAch.proofImageUrl.startsWith('http') ? activeAch.proofImageUrl : `http://localhost:5000${activeAch.proofImageUrl}`)
            : '';
          return (
            <motion.div
              key="ach-lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-8"
              style={{ background: 'rgba(3,0,20,0.92)', backdropFilter: 'blur(16px)' }}
              onClick={() => setActiveAch(null)}
            >
              <motion.div
                initial={{ scale: 0.7, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 30 }}
                transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                className="relative max-w-4xl w-full flex flex-col rounded-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
                style={{ boxShadow: `0 0 100px ${accentColor}55, 0 25px 80px rgba(0,0,0,0.8)`, border: `1px solid ${accentColor}33` }}
              >
                <div className="flex items-center justify-between px-5 py-4 bg-[#0d0d1f] border-b border-white/10">
                  <div className="min-w-0 flex-1 pr-4">
                    <h3 className="font-extrabold text-white text-base truncate">{activeAch.title}</h3>
                    {activeAch.date && (
                      <p className="text-xs font-semibold mt-0.5 truncate" style={{ color: accentColor }}>
                        {activeAch.date}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={achImg}
                      target="_blank"
                      rel="noreferrer"
                      className="ripple-btn flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white brand-glow-btn"
                    >
                      <ExternalLink size={13} />
                      Open Full
                    </motion.a>
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setActiveAch(null)}
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-red-500/70 flex items-center justify-center text-white transition-all font-bold text-base"
                      aria-label="Close"
                    >
                      ✕
                    </motion.button>
                  </div>
                </div>

                <div className="bg-[#07071a] flex items-center justify-center p-6 min-h-[50vh]">
                  <motion.img
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1, duration: 0.3 }}
                    src={achImg}
                    alt={activeAch.title}
                    className="max-w-full max-h-[65vh] object-contain rounded-xl"
                    style={{ boxShadow: `0 8px 60px ${accentColor}44` }}
                  />
                </div>

                <div className="flex items-center justify-between px-5 py-3 bg-[#0d0d1f] border-t border-white/10">
                  {activeAch.date && (
                    <span className="flex items-center gap-1.5 text-xs text-white/50 font-semibold">
                      <Calendar size={12} />
                      {activeAch.date}
                    </span>
                  )}
                  <span className="text-[11px] text-white/30">Click outside to close</span>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

    </div>
  );
};

export default PublicPortfolio;

