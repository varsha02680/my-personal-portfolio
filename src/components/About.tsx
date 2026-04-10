import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { GlassCard } from "./GlassCard";

export function About() {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <SectionHeader 
          title="Varsha Jeena" 
          subtitle="About me"
          align="left"
        />
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden glass p-4">
              <img 
                src="https://i.ibb.co/DgG3j7mt/merii.jpg" 
                alt="Varsha Jeena" 
                className="w-full h-full object-cover rounded-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/30 rounded-full blur-3xl" />
          </motion.div>
          
          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-xl leading-relaxed"
            >
              I'm a first-year B.Tech Mechatronics student currently focusing on Robotics, autonomous systems, and mechanical/electronic integration. Highly motivated to apply analytical reasoning and technical skills to develop innovative automation solutions.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
