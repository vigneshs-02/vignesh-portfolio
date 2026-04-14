import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  useScrollAnimation,
  fadeUpVariant,
  staggerContainer,
} from "@/hooks/useScrollAnimation";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { IoSend } from "react-icons/io5";
import emailjs from '@emailjs/browser';

const contactItems = [
  {
    icon: MdEmail,
    label: "Email",
    value: "vignesh0204s@gmail.com",
    href: "mailto:vignesh0204s@gmail.com",
    iconColor: "text-[#EF4444]",
  },
  {
    icon: MdPhone,
    label: "Phone",
    value: "+91 8925313114",
    href: "tel:+918925313114",
    iconColor: "text-[#22C55E]",
  },
  {
    icon: MdLocationOn,
    label: "Location",
    value: "Chennai, Tamil Nadu",
    href: null,
    iconColor: "text-[#F97316]",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/vignesh124",
    href: "https://linkedin.com/in/vignesh124",
    iconColor: "text-[#0A66C2]",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "github.com/vigneshs-02",
    href: "https://github.com/vigneshs-02",
    iconColor: "text-[#1E293B]",
  },
];

const Contact = () => {
  const { ref, isInView } = useScrollAnimation();
  const formRef = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  if (!formRef.current) return;

  setSending(true);

  emailjs
    .sendForm(
      "service_d4prdqw",
      "template_61vlp28",
      formRef.current,
      "7dh1WJthMBm2EehyV"
    )
    .then(() => {
      alert("Message sent successfully ✅");
      formRef.current?.reset();
    })
    .catch((error) => {
      console.error(error);
      alert("Failed to send message ❌");
    })
    .finally(() => {
      setSending(false);
    });
};

  return (
    <section id="contact" className="py-24 px-[6%] bg-card">
      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-5xl mx-auto"
      >
        <motion.div variants={fadeUpVariant} className="text-center mb-16">
          <p className="font-dm text-xs font-medium tracking-widest text-primary uppercase mb-3">
            Contact Me
          </p>
          <h2 className="font-playfair text-4xl font-bold text-heading mb-3">
            Get In Touch
          </h2>
          <p className="font-dm text-sm text-body">
            Have an opportunity or want to connect? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left */}
          <motion.div variants={fadeUpVariant}>
            <div className="space-y-5">
              {contactItems.map((item) => {
                const content = (
                  <div className="flex items-start gap-4">
                    <item.icon
                      className={`${item.iconColor} mt-0.5 shrink-0`}
                      size={20}
                    />
                    <div>
                      <p className="font-dm text-xs text-body-light">
                        {item.label}
                      </p>
                      <p className="font-dm text-sm text-heading">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block hover:opacity-80 transition-opacity"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div variants={fadeUpVariant}>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-5 bg-card border border-border rounded-2xl shadow-2xl p-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-dm text-sm font-medium text-heading block mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    name="user_name"
                    placeholder="Your name"
                    required
                    className="w-full bg-card border border-border rounded-xl px-4 py-3 font-dm text-sm text-heading placeholder:text-body-light focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div>
                  <label className="font-dm text-sm font-medium text-heading block mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    name="user_email"
                    placeholder="you@example.com"
                    required
                    className="w-full bg-card border border-border rounded-xl px-4 py-3 font-dm text-sm text-heading placeholder:text-body-light focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="font-dm text-sm font-medium text-heading block mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  required
                  className="w-full bg-card border border-border rounded-xl px-4 py-3 font-dm text-sm text-heading placeholder:text-body-light focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label className="font-dm text-sm font-medium text-heading block mb-1.5">
                  Message
                </label>
                <textarea
                  rows={5}
                  name="message"
                  placeholder="Your message..."
                  required
                  className="w-full bg-card border border-border rounded-xl px-4 py-3 font-dm text-sm text-heading placeholder:text-body-light focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full bg-navy text-primary-foreground font-dm text-sm font-medium py-3 rounded-full hover:bg-navy-dark active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
              >
                {sending ? "Sending..." : "Send Message"}
                <IoSend size={16} />
              </button>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;