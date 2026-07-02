import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const DUMMY_PROJECTS = [
  {
    id: 1,
    title: 'AuraMen E-Commerce Platform',
    description: 'A full-stack e-commerce platform with Google authentication, secure payment gateway integration, and a powerful admin dashboard for product and order management. Built using EJS and Node.js with scalable backend architecture.',
    tags: ['Node.js', 'EJS', 'MongoDB', 'Payment Gateway', 'Google Auth'],
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop',
    githubUrl: 'https://github.com/Abhishekvp932/Aura-Ecommerce',
    liveUrl: 'https://aura-ecommerce.onrender.com/'
  },
  
  {
    id: 2,
    title: 'CareSlot - Doctor Appointment System',
    description: 'A feature-rich doctor booking platform with real-time chat, video consultation, secure payments, and role-based dashboards for admin and doctors. Built using MERN stack with TypeScript for scalability and maintainability.',
    tags: ['MERN', 'TypeScript', 'WebRTC', 'Socket.io', 'Payment Gateway'],
    image: 'https://www.shutterstock.com/image-vector/male-doctor-smiling-happy-face-600nw-2481032615.jpg',
    githubUrl: 'https://github.com/Abhishekvp932/CARESLOT',
    liveUrl: 'https://careslotsit.vercel.app/'
  },
  {
    id: 3,
    title: 'Real-Time Task Manager',
    description: 'A collaborative real-time task management app using Socket.io that allows multiple users to sync tasks instantly across devices with minimal latency.',
    tags: ['Node.js', 'Socket.io', 'React', 'Real-time'],
    image: 'https://otto.vet/wp-content/uploads/2025/03/task-management-process.png',
    githubUrl: 'https://github.com/Abhishekvp932/Task-Management',
    liveUrl: 'https://taskmanagement-eight-mu.vercel.app/'
  },
  {
    id: 4,
    title: 'PDF Editor & Generator',
    description: 'A web-based PDF editor that allows users to modify existing PDFs and generate new ones dynamically. Supports text editing, document manipulation, and export functionality.',
    tags: ['TypeScript', 'PDF-lib', 'React', 'File Handling'],
    image: 'data:image/jpeg;base64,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',
    githubUrl: 'https://github.com/Abhishekvp932/PDF_UPLOAD_TOOL',
    liveUrl: 'https://pdf-upload-tool.vercel.app/'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Projects() {
  return (
    <section className="py-20 border-t border-slate-800/50">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-4 mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white">Featured Projects</h2>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-slate-800 to-transparent"></div>
      </motion.div>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="grid md:grid-cols-2 gap-8"
      >
        {DUMMY_PROJECTS.map((project) => (
          <motion.div 
            key={project.id} 
            variants={itemVariants}
            className="group relative rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden hover:border-slate-700 transition-all duration-300"
          >
            {/* Project Image */}
            <div className="relative aspect-video overflow-hidden bg-slate-800">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${project.image})` }}
              ></div>
              <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-300"></div>
            </div>
            
            {/* Project Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-100 mb-2">{project.title}</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed line-clamp-2">
                {project.description}
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 text-xs font-medium text-indigo-300 bg-indigo-500/10 rounded-full border border-indigo-500/20">
                    {tag}
                  </span>
                ))}
              </div>
              
              {/* Links */}
              <div className="flex items-center gap-4">
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                  Code
                </a>
                <a 
                  href={project.liveUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
