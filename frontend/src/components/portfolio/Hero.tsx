import { Github, Linkedin, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';
import BannerImage from  '@/assets/1745997285118.jpg';
export default function Hero() {
  return (
    <section className="py-24 md:py-32 flex flex-col md:flex-row items-center justify-between min-h-[85vh] gap-12">
      
      {/* Text Content */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex-1 flex flex-col justify-center"
      >

        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight"
        >
          Hi, I'm <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">Abhishek VP</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="text-xl md:text-2xl text-slate-400 max-w-xl mb-10 leading-relaxed font-light"
        >
          Software Developer specializing in <strong className="text-slate-200 font-semibold">MERN</strong>, <strong className="text-slate-200 font-semibold">TypeScript</strong>, and <strong className="text-slate-200 font-semibold">Next.js</strong>. Building premium, high-performance web applications with stunning aesthetics.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="flex flex-wrap items-center gap-4"
        >
          <a  href="https://github.com/Abhishekvp932" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-50 text-slate-950 font-semibold hover:bg-slate-200 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            <Github className="w-5 h-5" />
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/abhishek-vp-46aa65327/" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-medium hover:bg-slate-800 hover:text-white hover:border-slate-700 hover:scale-105 transition-all">
            <Linkedin className="w-5 h-5" />
            LinkedIn
          </a>
          <a href="https://leetcode.com/u/AbhishekvpDev/" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-medium hover:bg-slate-800 hover:text-white hover:border-slate-700 hover:scale-105 transition-all">
            <Code2 className="w-5 h-5" />
            LeetCode
          </a>
        </motion.div>
      </motion.div>

      {/* Hero Image */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        className="flex-1 w-full max-w-sm md:max-w-md lg:max-w-lg relative group"
      >
        <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-cyan-400 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative aspect-square rounded-[2rem] bg-slate-900 border border-slate-700/50 shadow-2xl overflow-hidden rotate-3 group-hover:rotate-0 transition-transform duration-500">
           {/* Replace this dummy landscape with your actual picture */}
           <img 
             src={BannerImage}
             alt="Abhishek VP" 
             className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-110"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
        </div>
      </motion.div>
      
    </section>
  );
}
