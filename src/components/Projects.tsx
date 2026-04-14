import { useState } from "react";
import { motion } from "framer-motion";
import { useScrollAnimation, fadeUpVariant, staggerContainer } from "@/hooks/useScrollAnimation";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import eatzoImage from "../assets/3. Home.png";
import expenceTracker from "../assets/DashBoard.png";

const projects = [
  {
    image: eatzoImage,
    title: "Eatzo — Full Stack Food Delivery App",
    year: "2025",
    category: "Full Stack",
    tags: ["Java Spring Boot", "React.js", "MySQL", "JWT", "Docker"],
    description:
      "Full stack food delivery app with customer and admin panels. Features JWT authentication with role-based access control, RESTful APIs with Spring Boot and JPA/Hibernate, MySQL with Docker deployment on Railway. Admin panel for food management and order tracking deployed on Vercel.",
    github: "https://github.com/vigneshs-02/eatzo-fullstack-app",
    live: "https://eatzo-fullstack-app.vercel.app/",
  },
  {
  image:expenceTracker,
  title: "Expense Tracker — Full Stack Application",
  year: "2025",
  category: "Full Stack",
  tags: [
    "React (Vite)",
    "Spring Boot",
    "MySQL",
    "REST APIs",
    "Recharts"
  ],
  description:
    "A full-stack Expense Tracker web application built using React frontend and Spring Boot backend with MySQL database. Features include user signup/login, protected routes, income and expense management, transaction history, dashboard summary with total balance, and real-time expense analytics using Recharts.",
  github: "https://github.com/vigneshs-02/Expense-Tracker-FullStack",
  live: "https://github.com/vigneshs-02/Expense-Tracker-FullStack",
},
];

const filters = ["All", "Full Stack", "Frontend"];

const Projects = () => {
  const { ref, isInView } = useScrollAnimation();
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All" ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 px-[6%] bg-card">
      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-5xl mx-auto"
      >
        <motion.div variants={fadeUpVariant} className="text-center mb-12">
          <p className="font-dm text-xs font-medium tracking-widest text-primary uppercase mb-3">What I Built</p>
          <h2 className="font-playfair text-4xl font-bold text-heading mb-3">Projects</h2>
          <p className="font-dm text-body text-sm">Here are the projects I've built. More coming soon.</p>
        </motion.div>

        <motion.div variants={fadeUpVariant} className="flex justify-center gap-3 mb-12 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`font-dm text-sm px-5 py-2 rounded-full border transition-all duration-200 ${
                activeFilter === f
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-body border-border hover:border-primary hover:text-primary"
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <motion.div
              key={project.title}
              variants={fadeUpVariant}
              whileHover={{ y: -4 }}
              className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="h-48 bg-primary-light flex items-center justify-center">
                {/*<span className="font-playfair text-primary text-lg font-semibold">{project.title.split("—")[0]}</span>*/}
                <img src={project.image} alt={project.title} className="w-full h-full object-cover hover:scale-105 transition duration-500 "/>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag) => (
                    <span key={tag} className="font-dm text-xs px-2.5 py-1 rounded-md bg-background border border-border text-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-playfair text-lg font-semibold text-heading mb-1">{project.title}</h3>
                <p className="font-dm text-xs text-body-light mb-3">{project.year}</p>
                <p className="font-dm text-sm text-body leading-relaxed mb-4">{project.description}</p>
                <div className="flex gap-4">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="font-dm text-sm text-body hover:text-primary flex items-center gap-1.5 transition-colors">
                    <FiGithub size={16} /> View Code
                  </a>
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="font-dm text-sm text-primary hover:text-primary-dark flex items-center gap-1.5 transition-colors">
                    <FiExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;
