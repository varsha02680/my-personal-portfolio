import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { GlassCard } from "./GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Linkedin, Instagram } from "lucide-react";

const XIcon = () => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className="w-5 h-5"
  >
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932L18.901 1.153zM17.61 20.644h2.039L6.486 3.24H4.298L17.61 20.644z" />
  </svg>
);

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <SectionHeader 
          title="Get In Touch" 
          subtitle="Have a project in mind? Let's build something amazing together."
        />
        
        <div className="max-w-2xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8 text-center"
          >
            <div>
              <h3 className="text-3xl font-bold mb-6">Let's Talk</h3>
              <p className="text-muted-foreground text-lg mb-8">
                I'm always open to discussing new projects, creative ideas or 
                opportunities to be part of your visions.
              </p>
            </div>
            
            <div className="space-y-6 inline-block text-left">
              {[
                { icon: <Mail />, label: "Email", value: "varsha.official.connect@gmail.com" },
                { icon: <Phone />, label: "Phone", value: "+919027082216" },
                { icon: <MapPin />, label: "Location", value: "Haldwani, Uttarakhand" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-primary">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className="font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="pt-8">
              <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-4">Follow Me</p>
              <div className="flex gap-4 justify-center">
                {[
                  { icon: <Instagram />, href: "#" },
                  { icon: <Linkedin />, href: "https://www.linkedin.com/in/varsha-jeena-87930a356?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
                  { icon: <XIcon />, href: "https://x.com/Connect_Varsha" }
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5, scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9, rotate: -5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    className="w-12 h-12 rounded-2xl glass flex items-center justify-center hover:text-primary transition-colors"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
