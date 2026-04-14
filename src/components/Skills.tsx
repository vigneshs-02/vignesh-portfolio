import { motion } from "framer-motion";
import { useScrollAnimation, fadeUpVariant, staggerContainer } from "@/hooks/useScrollAnimation";
import { FiMonitor, FiServer, FiDatabase, FiLayers, FiTool, FiGlobe } from "react-icons/fi";

const skillCategories = [
  { title: "Frontend", icon: FiMonitor, skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js"], iconColor: "text-[#3B82F6]", iconBg: "bg-[#DBEAFE]" },
  { title: "Backend", icon: FiServer, skills: ["Java", "Spring Boot", "REST API", "Servlet/JSP"], iconColor: "text-[#22C55E]", iconBg: "bg-[#DCFCE7]" },
  { title: "Database & SQL", icon: FiDatabase, skills: ["Oracle SQL", "MySQL", "JDBC", "JPA/Hibernate"], iconColor: "text-[#F59E0B]", iconBg: "bg-[#FEF3C7]" },
  { title: "Frameworks & Libraries", icon: FiLayers, skills: ["Spring Framework", "Hibernate (ORM)", "React.js"], iconColor: "text-[#A855F7]", iconBg: "bg-[#F3E8FF]" },
  { title: "Tools & IDEs", icon: FiTool, skills: ["Eclipse", "VS Code", "Postman", "Git"], iconColor: "text-[#F97316]", iconBg: "bg-[#FFF7ED]" },
  { title: "Languages", icon: FiGlobe, skills: ["English (Professional)", "Tamil (Native)"], iconColor: "text-[#14B8A6]", iconBg: "bg-[#CCFBF1]" },
];

const Skills = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="skills" className="py-24 px-[6%] bg-background">
      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-5xl mx-auto"
      >
        <motion.div variants={fadeUpVariant} className="text-center mb-16">
          <p className="font-dm text-xs font-medium tracking-widest text-primary uppercase mb-3">What I Know</p>
          <h2 className="font-playfair text-4xl font-bold text-heading">Technical Skills</h2>
        </motion.div>

        <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat) => (
            <motion.div
              key={cat.title}
              variants={fadeUpVariant}
              className="bg-card rounded-2xl p-6 border border-border hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 ${cat.iconBg} rounded-xl flex items-center justify-center`}>
                  <cat.icon className={cat.iconColor} size={20} />
                </div>
                <h3 className="font-playfair text-lg font-semibold text-heading">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-dm text-sm px-3 py-1.5 rounded-lg bg-card border border-border text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
