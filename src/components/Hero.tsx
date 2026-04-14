import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import { FiExternalLink } from "react-icons/fi";
import { FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { fadeUpVariant, staggerContainer } from "@/hooks/useScrollAnimation";
import profileImage from "../assets/vignesh.jpg";

const socials = [
  { icon: FaLinkedin, href: "https://linkedin.com/in/vignesh124" },
  { icon: FaGithub, href: "https://github.com/vigneshs-02" },
  { icon: MdEmail, href: "mailto:vignesh0204s@gmail.com" },
  { icon: FaWhatsapp, href: "https://wa.me/918925313114" },
];

const Hero = () => {
  return (
    <section id="home" className="min-h-screen pt-24 pb-16 px-[7%]">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto"
      >
        {/* Left */}
        <div className="order-2 lg:order-1">
          <motion.h1 variants={fadeUpVariant} className="font-playfair font-bold leading-[1.1] mb-8 overflow-visible">
            <span className="text-3xl lg:text-3xl text-heading block mb-2">Hi, I'm</span>
            <span
              className="text-5xl lg:text-6xl leading-[1.2]"
              style={{
                background: "linear-gradient(135deg, hsl(199 89% 48%) 0%, hsl(201 90% 32%) 50%, hsl(187 72% 42%) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Vignesh S
            </span>
          </motion.h1>

          <motion.div variants={fadeUpVariant} className="font-dm text-2xl text-body mb-6">
            I am a{" "}
            <TypeAnimation
              sequence={[
                "Java Full Stack Developer", 2000,
                "React.js Developer", 2000,
                "Backend Developer", 2000,
                "Frontend Developer", 2000,
                "Spring Boot Developer", 2000,
              ]}
              wrapper="span"
              repeat={Infinity}
              className="text-primary font-medium"
            />
          </motion.div>

          <motion.p variants={fadeUpVariant} className="font-dm text-base text-body leading-relaxed mb-10 max-w-lg">
            Java Full Stack Developer (Fresher) with hands-on experience building responsive
            web applications using Java, Spring Boot, React.js, and Oracle SQL. Passionate
            about clean code and delivering user-focused digital solutions.
          </motion.p>

          <motion.div variants={fadeUpVariant} className="flex gap-4 mb-8 flex-wrap">
            <a
              href="https://drive.google.com/file/d/1tI5XDUGetlo6aM5A5SUhmjueeBYSuI1H/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="font-dm text-sm bg-navy text-white px-6 py-2.5 rounded-full hover:bg-navy-dark transition-all duration-200 flex items-center gap-2 shadow-sm"
            >
              Check Resume <FiExternalLink size={15} />
            </a>
            <Link
              to="projects"
              smooth
              duration={600}
              className="font-dm text-sm border border-navy text-navy px-6 py-2.5 rounded-full hover:bg-navy hover:text-white transition-all duration-200 cursor-pointer"
            >
              View Projects
            </Link>
          </motion.div>

          <motion.div variants={fadeUpVariant} className="flex gap-5">
            {socials.map((s, i) => (
              <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="text-body hover:text-navy transition-colors duration-200">
                <s.icon size={22} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right — Profile Photo */}
        <motion.div variants={fadeUpVariant} className="order-1 lg:order-2 flex justify-center">
          <div className="relative w-72 h-72 lg:w-96 lg:h-96">
            {/* Spinning dashed ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30 animate-spin-slow" />
            {/* Static inner ring */}
            <div className="absolute inset-3 rounded-full border-2 border-primary/20" />
            {/* Photo placeholder */}
            <div className="absolute inset-6 rounded-full bg-primary-light flex items-center justify-center overflow-hidden">
              <span className="font-playfair text-6xl lg:text-7xl font-bold text-primary">VS</span>
             {/*<img src={profileImage} alt="Vignesh" className="w-full h-full object-cover"/>*/}
            </div>

            {/* Available card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-2 -right-2 bg-card rounded-2xl shadow-lg px-4 py-3 flex items-center gap-3 border border-border"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "hsl(145 80% 92%)" }}>
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "hsl(145 63% 49%)" }} />
              </div>
              <div>
                <p className="font-dm text-xs font-semibold text-heading">Available for work</p>
                <p className="font-dm text-[10px] text-body-light">Open to opportunities</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
