import { motion } from "framer-motion";
import SecondImage from "@/assets/unnamed.jpg";
export default function About() {
  return (
    <section className="py-20 border-t border-slate-800/50 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >

        
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            About Me
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-slate-800 to-transparent"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6 text-lg text-slate-400 font-light leading-relaxed"
          >
            <p>
              Hello! My name is{" "}
              <strong className="text-slate-200 font-medium">
                Abhishek VP
              </strong>
              . I am a passionate Software Developer who enjoys solving complex
              problems and building seamless digital experiences.
            </p>
            <p>
              With a strong foundation in the{" "}
              <strong className="text-indigo-400 font-medium">
                MERN stack (MongoDB, Express, React, Node.js)
              </strong>{" "}
              and modern technologies like{" "}
              <strong className="text-purple-400 font-medium">
                TypeScript
              </strong>{" "}
              and <strong className="text-cyan-400 font-medium">Next.js</strong>
              , I have cultivated a deep understanding of full-stack
              development. I focus on writing clean, scalable code and
              delivering intuitive user interfaces that leave a lasting impact.
            </p>
            <p>
              Whether I'm setting up a robust backend architecture or polishing
              a pixel-perfect frontend, my goal is always to create software
              that thrives at the intersection of performance and aesthetics.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="relative group"
          >
            {/* Aesthetic decorative element */}
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative aspect-square rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center overflow-hidden">
              {/* Dummy Image for user to replace */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${SecondImage})` }}
              ></div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
