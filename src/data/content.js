import {
  SiHtml5,
  SiCss as SiCss3,
  SiBootstrap,
  SiSass,
  SiTailwindcss,
  SiFigma,
  SiGit,
  SiReact,
  SiJavascript,
} from "react-icons/si";
import {
  Figma,
  FileCode2,
  Smartphone,
  LayoutPanelTop,
  Palette,
  BarChart3,
} from "lucide-react";

import project1 from "../assets/project-1.png";
import project2 from "../assets/project-2.png";
import project3 from "../assets/project-3.png";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

// Brand-colored technology icons shown under the hero
export const heroTech = [
  { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", Icon: SiCss3, color: "#1572B6" },
  { name: "Bootstrap", Icon: SiBootstrap, color: "#7952B3" },
  { name: "Sass", Icon: SiSass, color: "#CC6699" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
  { name: "Git", Icon: SiGit, color: "#F05032" },
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
];

export const stats = [
  { icon: "calendar", value: "10", label: "Years Experience" },
  { icon: "code", value: "100+", label: "Projects Completed" },
  { icon: "smile", value: "30+", label: "Happy Clients" },
  { icon: "trophy", value: "100%", label: "Client Satisfaction" },
];

export const services = [
  {
    Icon: Figma,
    title: "Figma to React",
    text: "Pixel-perfect designs turned into clean, reusable React components.",
  },
  {
    Icon: FileCode2,
    title: "PSD to React",
    text: "Photoshop templates converted to fast, Tailwind-styled React code.",
  },
  {
    Icon: Smartphone,
    title: "Responsive websites",
    text: "Mobile-first HTML, CSS, and Bootstrap 5 sites that work on every screen.",
  },
  {
    Icon: LayoutPanelTop,
    title: "Landing pages",
    text: "Clear, conversion-focused pages for SaaS products and small businesses.",
  },
  {
    Icon: Palette,
    title: "UI design in Figma",
    text: "App and web screens, prototypes, and simple design systems.",
  },
  {
    Icon: BarChart3,
    title: "React dashboards",
    text: "Interactive analytics dashboards with charts and clean data views.",
  },
];

// Skill levels match the bars in the design (percentages)
export const skills = [
  { name: "HTML", level: 95, Icon: SiHtml5, color: "#E34F26" },
  { name: "Figma", level: 80, Icon: SiFigma, color: "#F24E1E" },
  { name: "CSS", level: 90, Icon: SiCss3, color: "#1572B6" },
  { name: "Sass", level: 80, Icon: SiSass, color: "#CC6699" },
  { name: "Bootstrap", level: 98, Icon: SiBootstrap, color: "#7952B3" },
  { name: "JavaScript", level: 75, Icon: SiJavascript, color: "#F7DF1E" },
  { name: "Git", level: 85, Icon: SiGit, color: "#F05032" },
  { name: "React", level: 75, Icon: SiReact, color: "#61DAFB" },
  { name: "Tailwind", level: 80, Icon: SiTailwindcss, color: "#38BDF8" },
];

// Replace the "#" links with your live project URLs
export const projects = [
  {
    title: "Management Information System",
    text: "A Complete MIS System Designed For Flight Schools",
    image: project1,
    href: "https://flyawayhub.com/",
  },
  {
    title: "Bus Management System",
    text: "Motorway Express provides you the best services for your vacations or trips",
    image: project2,
    href: "https://motorwayexpress.pk/",
  },
  {
    title: "Company Portfolio Site",
    text: "A consulting firm, that talks to clients and understands their needs and deliver solutions.",
    image: project3,
    href: "https://smsami.com/",
  },
];

export const testimonial = {
  text: "I had a great experience with Ayesha, very patient and highly capable. Everything was received before the scheduled deadline and she was very accommodating. I highly recommend.",
  name: "jonbstorey",
  country: "United States",
};

// Replace the "#" links with your real profile URLs
export const contact = {
  email: "ayesha.riaz580@gmail.com",
  phone: "0322 2795693",
  fiverr: "https://www.fiverr.com/sellers/ayeshariaz580/",
  linkedin: "https://www.linkedin.com/in/theayeshariaz/",
};
