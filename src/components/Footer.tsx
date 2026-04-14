import { Link } from "react-scroll";
import { FaLinkedin, FaGithub, FaWhatsapp, FaPhone } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const navLinks = ["Home", "Skills", "Projects", "Education"];
const socials = [
  { icon: FaPhone, href: "tel:+918925313114" },
  { icon: MdEmail, href: "mailto:vignesh0204s@gmail.com" },
  { icon: FaLinkedin, href: "https://linkedin.com/in/vignesh124" },
  { icon: FaGithub, href: "https://github.com/vigneshs-02" },
  { icon: FaWhatsapp, href: "https://wa.me/918925313114" },
];

const Footer = () => (
  <footer className="bg-background border-t border-border py-12 px-[6%]">
    <div className="flex flex-col items-center gap-6">
      <Link to="home" smooth duration={600} className="font-playfair text-xl font-bold text-primary cursor-pointer">
        Vignesh S
      </Link>

      <div className="flex gap-8 flex-wrap justify-center">
        {navLinks.map((link) => (
          <Link
            key={link}
            to={link.toLowerCase()}
            smooth
            duration={600}
            className="font-dm text-sm text-body hover:text-primary transition-colors duration-200 cursor-pointer"
          >
            {link}
          </Link>
        ))}
      </div>

      <div className="flex gap-5">
        {socials.map((s, i) => (
          <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="text-body hover:text-navy transition-colors duration-200">
            <s.icon size={20} />
          </a>
        ))}
      </div>

      <div className="w-full max-w-xs h-px bg-border" />

      <p className="font-dm text-xs text-body-light">© 2025 Vignesh S. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
