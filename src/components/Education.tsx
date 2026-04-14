import { motion } from "framer-motion";
import { useScrollAnimation, fadeUpVariant, staggerContainer } from "@/hooks/useScrollAnimation";

const education = [
  {
    badge: "Graduated",
    degree: "B.Sc. Computer Science",
    school: "AM Jain College, University of Madras — Chennai, Tamil Nadu",
    year: "2021 – 2025",
    result: "GPA: 7.88 / 10",
  },
  {
    badge: "Completed",
    degree: "Higher Secondary Certificate (HSC)",
    school: "Govt. Boys Hr. Sec. School, Porur — Chennai, Tamil Nadu",
    year: "2020 – 2022",
    result: "63%",
  },
  {
    badge: "Completed",
    degree: "Secondary School Leaving Certificate (SSLC)",
    school: "Govt. Hr. Sec. School, Pattur — Chennai, Tamil Nadu",
    year: "2018 – 2020",
    result: "69%",
  },
];

const Education = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="education" className="py-24 px-[6%] bg-background">
      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-3xl mx-auto"
      >
        <motion.div variants={fadeUpVariant} className="text-center mb-16">
          <p className="font-dm text-xs font-medium tracking-widest text-primary uppercase mb-3">My Background</p>
          <h2 className="font-playfair text-4xl font-bold text-heading">Education</h2>
        </motion.div>

        <div className="relative pl-8">
          {/* Timeline line */}
          <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-primary/30" />

          <motion.div variants={staggerContainer} className="space-y-10">
            {education.map((item, i) => (
              <motion.div key={i} variants={fadeUpVariant} className="relative">
                {/* Dot */}
                <div className="absolute -left-[25px] top-2 w-3 h-3 rounded-full bg-primary" />

                <div className="bg-card rounded-2xl p-6 border border-border">
                  <span className="font-dm text-xs font-medium text-primary tracking-wider uppercase">
                    {item.badge}
                  </span>
                  <h3 className="font-playfair text-lg font-semibold text-heading mt-3">{item.degree}</h3>
                  <p className="font-dm text-sm text-body mt-1">{item.school}</p>
                  <p className="font-dm text-xs text-body-light mt-2">
                    {item.year} &nbsp;|&nbsp; {item.result}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Education;
