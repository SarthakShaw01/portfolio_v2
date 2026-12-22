// Reveal / development kickoff timestamp: 8 March 2027, 4:30 PM IST (+05:30)
export const ATTENDIQ_REVEAL_ISO = "2027-03-08T16:30:00+05:30";
export const ATTENDIQ_REVEAL_TIMESTAMP = Date.parse(ATTENDIQ_REVEAL_ISO);
export const ATTENDIQ_REVEAL_LABEL = "8 March 2027";
export const ATTENDIQ_REVEAL_TIME_LABEL = "8 March 2027 · 4:30 PM IST";

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isRevealed: boolean;
}

export function getCountdownParts(nowMs: number | null): CountdownParts {
  if (nowMs === null) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isRevealed: false,
    };
  }

  const diff = ATTENDIQ_REVEAL_TIMESTAMP - nowMs;
  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isRevealed: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isRevealed: false,
  };
}

export const ATTENDIQ = {
  slug: "attendiq",
  href: "/projects/attendiq",
  name: "ATTENDIQ",
  subtitle: "Intelligent Academic Attendance & Productivity System",
  category: "Major Academic Project",
  type: "Mobile Application",
  platform: "Android",
  status: "In Development",
  approach: "Phase-wise Development (Seven Phases)",
  revealDate: ATTENDIQ_REVEAL_LABEL,
  teaserSummary:
    "Scheduled major academic mobile application kicking off on 8 March 2027. Full project architecture, seven-phase roadmap, and module specifications unlock automatically on launch day.",
  overview: [
    "ATTENDIQ is an intelligent academic attendance and productivity management system designed to digitize and simplify traditional attendance management in educational institutions.",
    "The project aims to provide a centralized mobile platform for students, faculty, and administrators to manage attendance records, monitor academic activities, and access useful attendance statistics.",
    "The system will be developed in multiple phases, starting from UI/UX design and basic application development, followed by backend integration, database management, advanced attendance functionality, testing, and final deployment.",
    "The main objective is to develop a reliable, user-friendly, and efficient academic management solution.",
  ],
  objectives: [
    "Digitize traditional attendance management.",
    "Reduce manual attendance recording and calculation.",
    "Provide accurate attendance tracking.",
    "Allow students to monitor their attendance percentage.",
    "Enable faculty to manage student attendance.",
    "Generate attendance reports and academic statistics.",
    "Develop a secure and user-friendly mobile application.",
    "Improve academic productivity and transparency.",
  ],
  stack: [
    {
      group: "Frontend Development",
      items: ["Flutter", "Dart"],
    },
    {
      group: "Backend Development",
      items: ["Python", "REST API"],
    },
    {
      group: "Database",
      items: ["To be finalized during backend development"],
    },
    {
      group: "Development Tools",
      items: ["Android Studio", "Visual Studio Code", "Git & GitHub"],
    },
  ],
  phases: [
    {
      number: "01",
      title: "Project Planning & UI/UX Design",
      tasks: [
        "Define project requirements.",
        "Identify student, faculty, and admin modules.",
        "Design application architecture.",
        "Select the application color palette.",
        "Design the login and registration interfaces.",
        "Design student and faculty dashboards.",
        "Prepare the navigation structure.",
      ],
    },
    {
      number: "02",
      title: "Frontend Application Development",
      tasks: [
        "Set up the Flutter development environment.",
        "Implement the designed interfaces.",
        "Develop navigation between screens.",
        "Create reusable UI components.",
        "Implement form validation.",
        "Develop responsive mobile layouts.",
      ],
    },
    {
      number: "03",
      title: "Backend Development",
      tasks: [
        "Set up the Python backend.",
        "Develop REST APIs.",
        "Implement user authentication.",
        "Create student and faculty management functionality.",
        "Develop attendance management logic.",
        "Handle communication between frontend and backend.",
      ],
    },
    {
      number: "04",
      title: "Database Design & Integration",
      tasks: [
        "Design the database structure.",
        "Create student and faculty records.",
        "Store subject and class information.",
        "Store attendance records.",
        "Connect the database with backend APIs.",
        "Implement data retrieval and updating.",
      ],
    },
    {
      number: "05",
      title: "Smart Attendance Management",
      tasks: [
        "Implement the attendance recording mechanism.",
        "Develop attendance calculation functionality.",
        "Implement subject-wise attendance tracking.",
        "Develop attendance history.",
        "Introduce appropriate attendance verification mechanisms.",
      ],
    },
    {
      number: "06",
      title: "Analytics & Productivity Features",
      tasks: [
        "Develop attendance statistics.",
        "Display attendance percentages.",
        "Generate attendance reports.",
        "Implement academic schedule management.",
        "Provide useful academic progress insights.",
      ],
    },
    {
      number: "07",
      title: "Testing, Optimization & Deployment",
      tasks: [
        "Perform frontend and backend testing.",
        "Identify and fix application bugs.",
        "Test database integration.",
        "Improve application performance.",
        "Perform security and validation checks.",
        "Build the final Android application.",
        "Deploy and document the completed project.",
      ],
    },
  ],
  modules: [
    {
      name: "Student Module",
      features: [
        "Student registration and login.",
        "Personal dashboard.",
        "Subject-wise attendance percentage.",
        "Attendance history.",
        "Academic schedule.",
        "Attendance statistics.",
      ],
    },
    {
      name: "Faculty Module",
      features: [
        "Faculty login.",
        "Class management.",
        "Student management.",
        "Attendance recording.",
        "Attendance reports.",
      ],
    },
    {
      name: "Admin Module",
      features: [
        "User management.",
        "Student and faculty management.",
        "Academic structure management.",
        "Attendance monitoring.",
        "System administration.",
      ],
    },
  ],
  expectedOutcome: [
    "Digital attendance management.",
    "Student and faculty dashboards.",
    "Secure user authentication.",
    "Attendance percentage calculation.",
    "Attendance history and reporting.",
    "Academic analytics.",
    "Organized academic information.",
  ],
  philosophy: [
    "ATTENDIQ will follow a structured, phase-wise development approach.",
    "Each phase will be completed, tested, and integrated before moving to the next major phase. This approach will help maintain code quality, simplify debugging, and make project progress measurable.",
    "The project will begin with basic UI development and gradually evolve into a fully functional application with backend services, database integration, attendance management, and analytics.",
  ],
  vision:
    "The vision of ATTENDIQ is to create a smarter and more transparent academic environment by replacing traditional attendance management processes with an organized digital solution.",
  motto: "Building smarter academic management, one phase at a time.",
} as const;
