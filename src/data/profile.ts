export const SITE_URL = "https://sarthakshaw.in";

export const PROFILE = {
  name: "Sarthak Shaw",
  handle: "SarthakShaw01",
  role: "Aspiring Software Developer",
  tagline: "COMPUTER SCIENCE & BUSINESS SYSTEMS STUDENT",
  headline: "Building ideas into digital experiences.",
  subheadline:
    "I'm Sarthak Shaw, an aspiring software developer exploring programming, intelligent applications and modern technologies.",
  availability: "Open to internship opportunities",
  location: "Hooghly, West Bengal, India",
  email: "sarthakshaw000@gmail.com",
  phone: "+91 8910858605",
  phoneHref: "tel:+918910858605",
  website: SITE_URL,
  socials: {
    github: "https://github.com/SarthakShaw01",
    linkedin: "https://www.linkedin.com/in/sarthakshaw/",
    leetcode: "https://leetcode.com/u/SarthakShaw07/",
    instagram: "https://www.instagram.com/sarthak.shaw/",
  },
  leetcodeHandle: "SarthakShaw07",
  images: {
    hero: "/images/sarthak-hero.jpg",
    about: "/images/sarthak-about.jpg",
  },
  education: {
    degree: "Bachelor of Technology (B.Tech)",
    specialization: "Computer Science and Business Systems (CSBS)",
    institution: "Academy of Technology",
    university: "Maulana Abul Kalam Azad University of Technology (MAKAUT)",
    status: "2nd Year — 3rd Semester",
    period: "2025–2029 (Expected)",
    class12Board: "CBSE",
    coursework: [
      "Data Structures",
      "Programming",
      "Mathematics",
      "Database Management",
    ],
  },
  achievements: [
    {
      title: "Shotokan Karate — Black Belt",
      category: "Martial Arts & Discipline",
      summary:
        "Earned a Black Belt in Shotokan Karate through sustained training, technical precision, and long-term commitment—qualities I carry directly into software engineering and structured problem-solving.",
    },
  ],
  introduction: [
    "I'm Sarthak Shaw, a Computer Science and Business Systems student at Academy of Technology, passionate about software development, programming, and building technology-driven solutions.",
    "I enjoy exploring how software, artificial intelligence, and connected systems can solve practical problems. Through personal projects and academic learning, I am continuously developing my technical skills and strengthening my problem-solving abilities.",
    "Currently, I am exploring software development, AI-powered applications, and IoT-based systems, while working towards becoming a skilled software developer.",
  ],
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Education", href: "/education" },
  { label: "Achievements", href: "/achievements" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
] as const;
