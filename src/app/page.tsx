"use client";

import { motion } from "framer-motion";
import { 
  Code2, 
  Cpu, 
  Database, 
  Mail, 
  GraduationCap, 
  BookOpen, 
  FolderGit2, 
  Layers, 
  ExternalLink,
  ChevronRight,
  User,
  Link2,
  Sparkles,
  ArrowRight,
  Palette,
  Star
} from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    setMounted(true);

    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
        setLastScrollY(window.scrollY);
      }
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  if (!mounted) return null;

  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 1, ease: "easeOut" }
  };

  const skills = [
    { name: "Frontend Design", icon: <Code2 className="w-6 h-6" />, desc: "React, Next.js, TailWindCSS", color: "bg-blue-50 text-blue-400", border: "border-blue-100" },
    { name: "Backend Logic", icon: <Database className="w-6 h-6" />, desc: "Node.js, Express, DB Management", color: "bg-pink-50 text-pink-400", border: "border-pink-100" },
    { name: "System Flows", icon: <Layers className="w-6 h-6" />, desc: "Architecture & Scalable Systems", color: "bg-orange-50 text-orange-400", border: "border-orange-100" },
    { name: "Tech Creative", icon: <Palette className="w-6 h-6" />, desc: "Blending art with engineering", color: "bg-purple-50 text-purple-400", border: "border-purple-100" },
  ];

  const education = [
    { 
      title: "Current Engineering Studies", 
      institution: "Gurunanak Dev Engineering College", 
      period: "2024 - Present",
      description: "Exploring the fundamentals of high-tech systems.",
      color: "from-blue-50/50 to-white"
    },
    { 
      title: "Scientific Foundation", 
      institution: "Shri Maate Manikeshwari PU College", 
      period: "2022 - 2024",
      description: "Deep dive into Science and Technology basics.",
      color: "from-pink-50/50 to-white"
    },
    { 
      title: "Primary Excellence", 
      institution: "Sri Siddharoodh Public School", 
      period: "Graduated 2022",
      description: "Where the journey of curiosity began.",
      color: "from-orange-50/50 to-white"
    }
  ];

  return (
    <main className="min-h-screen relative bg-[#FFFAF5] text-[#2d3436] selection:bg-pink-100 selection:text-pink-600">
      {/* Vibrant Pastel Background Orbs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10 bg-mesh">
        <div className="absolute top-[10%] left-[-5%] w-[40rem] h-[40rem] bg-blue-200/20 rounded-full blur-[120px] floating" />
        <div className="absolute bottom-[20%] right-[-5%] w-[35rem] h-[35rem] bg-pink-200/20 rounded-full blur-[110px] floating" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[40%] left-[20%] w-[25rem] h-[25rem] bg-orange-200/15 rounded-full blur-[90px] floating" style={{ animationDelay: '4s' }} />
      </div>

      {/* Navbar */}
      <nav 
        className={`fixed top-0 w-full z-50 px-6 py-8 transition-transform duration-700 ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-4xl mx-auto flex justify-between items-center glass-morphism px-10 py-5 rounded-[3rem] border-white/40">
          <div className="text-2xl font-black tracking-tighter text-[#2d3436] flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-tr from-blue-400 via-pink-400 to-orange-400 rounded-2xl flex items-center justify-center text-white text-xl shadow-xl shadow-pink-200/30">V</div>
            <span className="opacity-90">Vaishnavi.</span>
          </div>
          <div className="hidden md:flex gap-12 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400">
            <a href="#about" className="hover:text-pink-500 transition-all">About</a>
            <a href="#skills" className="hover:text-blue-500 transition-all">Skills</a>
            <a href="#education" className="hover:text-orange-500 transition-all">Timeline</a>
          </div>
          <a href="mailto:hello@vaishnavi.com" className="group relative bg-[#2d3436] text-white px-8 py-3.5 rounded-full text-[10px] font-black uppercase tracking-widest overflow-hidden transition-all hover:scale-105 active:scale-95">
            <span className="relative z-10 transition-colors group-hover:text-black">Let's Connect</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-300 via-pink-300 to-orange-300 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-72 pb-40 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="inline-flex items-center gap-3 px-8 py-3 rounded-full bg-white border border-pink-50 text-pink-400 text-[10px] font-black uppercase tracking-[0.4em] mb-16 shadow-2xl shadow-pink-100/50"
          >
            <Star className="w-3 h-3 fill-pink-400" /> Shaping The Future
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-8xl md:text-[12rem] font-black mb-16 tracking-tighter leading-[0.8] text-[#2d3436]"
          >
            Always <br/> <span className="text-gradient">Vaishnavi</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-2xl md:text-3xl text-slate-400 max-w-3xl mx-auto mb-24 font-light leading-relaxed italic"
          >
            Crafting vibrant digital futures at Gurunanak Dev Engineering College. A fusion of engineering precision and colorful creativity.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <div className="w-1 h-20 bg-gradient-to-b from-blue-300 via-pink-300 to-orange-300 mx-auto rounded-full blur-[1px]" />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-48 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div {...fadeIn}>
            <div className="text-blue-400 text-[10px] font-black uppercase tracking-[0.5em] mb-10">Briefly Me</div>
            <h2 className="text-6xl font-black mb-16 text-[#2d3436] tracking-tighter">
              Technology is my <span className="underline decoration-pink-200 underline-offset-[12px]">Canvas</span>
            </h2>
            <div className="grid md:grid-cols-5 gap-12 items-center">
              <div className="md:col-span-3 space-y-12 text-left">
                <p className="text-3xl text-slate-500 leading-snug font-light">
                  I believe in a world where engineering meets elegance. As a first-year student, I am exploring how to build tools that are as beautiful as they are functional.
                </p>
                <p className="text-3xl text-slate-500 leading-snug font-light">
                  From deep code to vibrant interfaces, my journey is a constant search for balance and innovation in our digital age.
                </p>
              </div>
              <div className="md:col-span-2 grid grid-cols-1 gap-8">
                <div className="bg-white p-10 rounded-[3rem] shadow-xl shadow-blue-100/50 border border-blue-50 text-center -rotate-2">
                  <div className="text-6xl font-black text-blue-400 mb-2">Fast</div>
                  <div className="text-[10px] text-slate-300 uppercase tracking-widest font-black">Adopter</div>
                </div>
                <div className="bg-white p-10 rounded-[3rem] shadow-xl shadow-pink-100/50 border border-pink-50 text-center rotate-2">
                  <div className="text-6xl font-black text-pink-400 mb-2">Bold</div>
                  <div className="text-[10px] text-slate-300 uppercase tracking-widest font-black">Thinker</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-48 px-6 bg-white/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-32">
            <h2 className="text-7xl font-black mb-10 text-[#2d3436] tracking-tight">The Toolkit</h2>
            <p className="text-2xl text-slate-400 font-light italic">Every skill is a color on my palette.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {skills.map((skill, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -20, rotate: index % 2 === 0 ? 2 : -2 }}
                className={`bg-white p-14 rounded-[4rem] shadow-2xl shadow-slate-100/50 ${skill.border} border border-opacity-30 cursor-default group transition-all duration-500`}
              >
                <div className={`w-24 h-24 rounded-[2rem] ${skill.color} flex items-center justify-center mb-12 shadow-lg transition-all group-hover:scale-110 group-hover:rotate-12`}>
                  {skill.icon}
                </div>
                <h3 className="text-3xl font-black mb-6 text-[#2d3436] leading-none">{skill.name}</h3>
                <p className="text-slate-400 leading-relaxed font-bold text-sm opacity-60">{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="education" className="py-48 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-36">
            <div className="text-orange-400 text-[10px] font-black uppercase tracking-[0.4em] mb-6 whitespace-nowrap">My Evolution</div>
            <h2 className="text-7xl font-black text-[#2d3436] tracking-tighter leading-none">The Roadmap</h2>
          </div>
          <div className="relative space-y-16">
            {education.map((edu, index) => (
              <motion.div 
                key={index}
                {...fadeIn}
                className={`group bg-gradient-to-br ${edu.color} p-14 rounded-[4.5rem] border border-white shadow-2xl shadow-slate-100/30 hover:shadow-orange-100/40 transition-all flex flex-col md:flex-row gap-12 items-center`}
              >
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-orange-400 shrink-0 shadow-xl group-hover:scale-110 transition-transform duration-500">
                  <GraduationCap className="w-12 h-12" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <div className="text-slate-300 font-black text-[10px] uppercase tracking-[0.3em] mb-4 italic">{edu.period}</div>
                  <h3 className="text-4xl font-black text-[#2d3436] mb-3">{edu.title}</h3>
                  <div className="text-slate-400 font-black text-sm opacity-80 uppercase tracking-widest">{edu.institution}</div>
                </div>
                <div className="md:max-w-[150px] text-slate-300 font-bold text-[10px] text-right uppercase leading-loose border-l-2 border-white pl-6">
                  {edu.description}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-32 px-6 border-t border-slate-50 bg-[#FFFAF5]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-24 items-center">
          <div className="text-center md:text-left">
            <div className="text-5xl font-black mb-8 text-[#2d3436] tracking-tighter">Vaishnavi.</div>
            <p className="text-slate-400 font-bold max-w-xs leading-relaxed text-sm opacity-60 italic">Engineering bright futures with a touch of elegance and color.</p>
          </div>
          <div className="flex justify-center gap-12">
            {[
              { icon: <FolderGit2 />, color: "hover:bg-blue-400" },
              { icon: <Link2 />, color: "hover:bg-pink-400" },
              { icon: <Mail />, color: "hover:bg-orange-400" }
            ].map((item, id) => (
              <a key={id} href="#" className={`w-20 h-20 rounded-[2rem] bg-white flex items-center justify-center text-slate-300 ${item.color} hover:text-white transition-all shadow-xl hover:-translate-y-3`}>
                {item.icon}
              </a>
            ))}
          </div>
          <div className="text-center md:text-right">
            <div className="text-pink-300 text-[10px] font-black uppercase tracking-[0.3em] mb-4 italic">Colorful Persistence</div>
            <div className="text-sm font-black text-slate-200 uppercase tracking-widest">© 2024 V.PORTFOLIO</div>
          </div>
        </div>
      </footer>
    </main>
  );
}
