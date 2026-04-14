import { motion } from "framer-motion";
import { fadeUpVariant, staggerContainer } from "@/hooks/useScrollAnimation";
import { FaBriefcase, FaGraduationCap, FaCode } from "react-icons/fa";

const roles = [
  "Java Full Stack Developer",
  "React.js Developer",
  "Backend Developer",
  "Spring Boot Developer",
  "Software Engineer (Fresher)",
];

const About = () => {
  return (
    <section id="about" className="py-20 px-[7%] bg-card">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        {/* Heading */}
        <motion.div variants={fadeUpVariant} className="text-center mb-14">
          <p className="font-dm text-xs font-medium tracking-widest text-primary uppercase mb-3">
            Who I Am
          </p>
          <h2 className="font-playfair text-4xl font-bold text-heading mb-4">
            About Me
          </h2>
          <p className="font-dm text-body max-w-2xl mx-auto leading-relaxed">
            Java Full Stack Developer fresher with hands-on experience building
            responsive web applications using React.js, Spring Boot, MySQL, and
            REST APIs. Passionate about clean code, problem-solving, and
            creating user-focused digital solutions.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Left */}
          <motion.div
            variants={fadeUpVariant}
            className="bg-background border border-border rounded-2xl p-8 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaBriefcase className="text-primary" size={20} />
              <h3 className="font-playfair text-2xl font-semibold text-heading">
                Career Objective
              </h3>
            </div>

            <p className="font-dm text-body leading-relaxed mb-6">
              Actively seeking opportunities as a{" "}
              <span className="text-primary font-medium">
                Java Full Stack Developer
              </span>
              , Backend Developer, or React Frontend Developer where I can
              contribute to scalable web applications and continue growing in
              modern software development.
            </p>

            <div className="flex flex-wrap gap-3">
              {roles.map((role) => (
                <span
                  key={role}
                  className="font-dm text-sm px-4 py-2 rounded-full border border-border bg-card text-foreground"
                >
                  {role}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            variants={fadeUpVariant}
            className="space-y-6"
          >
            {/* Certification */}
            <div className="bg-background border border-border rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <FaGraduationCap className="text-primary" size={20} />
                <h3 className="font-playfair text-xl font-semibold text-heading">
                  Certification & Training
                </h3>
              </div>
              <p className="font-dm text-body">
                Java Full Stack Development — QSpiders
              </p>
              <p className="font-dm text-sm text-body-light mt-2">
                Core Java • Spring Boot • Hibernate • React.js • MySQL • Git
              </p>
            </div>

            {/* Current Learning */}
            <div className="bg-background border border-border rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <FaCode className="text-primary" size={20} />
                <h3 className="font-playfair text-xl font-semibold text-heading">
                  Currently Learning
                </h3>
              </div>
              <p className="font-dm text-body">
                Improving problem-solving, Data Structures, REST API design,
                full stack deployment, and scalable backend development using
                Spring Boot.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;