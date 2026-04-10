import { motion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { GlassCard } from "./GlassCard";
import { Badge } from "@/components/ui/badge";
import { 
  Code2, 
  Layout, 
  Database, 
  Terminal, 
  Cpu, 
  Globe 
} from "lucide-react";

const skillCategories = [
  {
    title: "",
    icon: <Code2 className="w-6 h-6" />,
    skills: ["Python", "C Programming", "Prompt Engineering", "Prototyping", "UI/UX Designer"],
    color: "text-blue-400"
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6">
        <SectionHeader 
          title="Technical Skills" 
          subtitle="The tools and technologies I use to bring ideas to life."
        />
        
        <div className="max-w-2xl mx-auto">
          {skillCategories.map((category, idx) => (
            <div key={idx}>
              <GlassCard delay={idx * 0.1} className="h-full">
                <div className={`mb-4 ${category.color}`}>
                  {category.icon}
                </div>
                {category.title && <h3 className="text-xl font-bold mb-4">{category.title}</h3>}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary" 
                      className="bg-white/5 hover:bg-primary/20 transition-colors cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
