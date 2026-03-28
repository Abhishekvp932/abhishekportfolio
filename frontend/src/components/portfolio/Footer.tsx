import { Github, Linkedin, Code2, Mail, MapPin,Smartphone  } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="py-12 mt-12 border-t border-slate-800/50"
    >
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Contact Info */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-white mb-2">Let's Connect</h2>
          {/* <p className="text-slate-400 font-light max-w-sm mb-4">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p> */}
          <div className="flex flex-col gap-2 text-sm text-slate-300">
             <span className="flex items-center gap-2 justify-center md:justify-start">
               <Mail className="w-4 h-4 text-indigo-400" /> abhishekvp.personal@gmail.com
             </span>
             <span className="flex items-center gap-2 justify-center md:justify-start">
               <Smartphone className="w-4 h-4 text-indigo-400" /> +91 8590613068
             </span>
             <span className="flex items-center gap-2 justify-center md:justify-start">
               <MapPin className="w-4 h-4 text-indigo-400" /> India
             </span>
          </div>
        </div>
        
        {/* Social Links */}
        <div className="flex items-center gap-4">
          <a href="https://github.com/Abhishekvp932" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white transition-all hover:scale-110">
            <span className="sr-only">GitHub</span>
            <Github className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/in/abhishek-vp-46aa65327/" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white transition-all hover:scale-110">
            <span className="sr-only">LinkedIn</span>
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="https://leetcode.com/u/AbhishekvpDev/" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white transition-all hover:scale-110">
            <span className="sr-only">LeetCode</span>
            <Code2 className="w-5 h-5" />
          </a>
        </div>
      </div>
      
      <div className="mt-12 text-center text-sm text-slate-600">
        <p>© {new Date().getFullYear()} Abhishek VP. All rights reserved.</p>
        <p className="mt-1">Built with React, TailwindCSS & ❤️</p>
      </div>
    </motion.footer>
  );
}
