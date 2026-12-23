import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";

const outDir = path.join(process.cwd(), "public", "resume");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "Sarthak_Shaw_Resume.pdf");

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 34, bottom: 32, left: 44, right: 44 },
  info: {
    Title: "Sarthak Shaw — Resume",
    Author: "Sarthak Shaw",
    Subject: "Aspiring Software Developer | B.Tech CSBS",
    Keywords:
      "Sarthak Shaw, Software Developer, B.Tech CSBS, Academy of Technology, Python, C++, Java, AI, IoT, Portfolio",
  },
});

const stream = fs.createWriteStream(outPath);
doc.pipe(stream);

// Explicit crisp white background
doc.rect(0, 0, doc.page.width, doc.page.height).fill("#FFFFFF");

const INK = "#111827";
const MUTED = "#4B5563";
const RULE = "#D1D5DB";
const LINK = "#1D4ED8";
const contentWidth =
  doc.page.width - doc.page.margins.left - doc.page.margins.right;

function sectionHeading(title) {
  doc.moveDown(0.55);
  const y = doc.y;
  doc
    .font("Helvetica-Bold")
    .fontSize(10)
    .fillColor(INK)
    .text(title.toUpperCase(), doc.page.margins.left, y, {
      characterSpacing: 0.85,
    });
  const lineY = doc.y + 2.5;
  doc
    .moveTo(doc.page.margins.left, lineY)
    .lineTo(doc.page.margins.left + contentWidth, lineY)
    .lineWidth(0.75)
    .strokeColor(RULE)
    .stroke();
  doc.y = lineY + 5.5;
}

function bullet(text) {
  const startX = doc.page.margins.left;
  const bulletX = startX + 6;
  const textX = startX + 15;
  const y = doc.y;

  doc.font("Helvetica").fontSize(9).fillColor(INK).text("•", bulletX, y);
  doc
    .font("Helvetica")
    .fontSize(9)
    .fillColor(MUTED)
    .text(text, textX, y, {
      width: contentWidth - 15,
      lineGap: 1.5,
    });
  doc.moveDown(0.14);
}

// Header
doc
  .font("Helvetica-Bold")
  .fontSize(20)
  .fillColor(INK)
  .text("SARTHAK SHAW", { characterSpacing: 0.6 });

doc
  .font("Helvetica-Bold")
  .fontSize(10)
  .fillColor(MUTED)
  .text(
    "Aspiring Software Developer  |  B.Tech CSBS  |  Open to Internship Opportunities"
  );

doc.moveDown(0.28);

// Contact line 1
doc.font("Helvetica").fontSize(8.8).fillColor(MUTED);
doc.text("Hooghly, West Bengal, India   |   ", { continued: true });
doc
  .fillColor(LINK)
  .text("sarthakshaw000@gmail.com", {
    link: "mailto:sarthakshaw000@gmail.com",
    continued: true,
  });
doc.fillColor(MUTED).text("   |   ", { continued: true });
doc
  .fillColor(LINK)
  .text("+91 8910858605", {
    link: "tel:+918910858605",
    continued: true,
  });
doc.fillColor(MUTED).text("   |   ", { continued: true });
doc
  .fillColor(LINK)
  .text("sarthakshaw.in", {
    link: "https://sarthakshaw.in",
  });

// Contact line 2
doc.moveDown(0.12);
doc.font("Helvetica").fontSize(8.8).fillColor(LINK);
doc.text("github.com/SarthakShaw01", {
  link: "https://github.com/SarthakShaw01",
  continued: true,
});
doc.fillColor(MUTED).text("   |   ", { continued: true });
doc.fillColor(LINK).text("linkedin.com/in/sarthakshaw", {
  link: "https://www.linkedin.com/in/sarthakshaw/",
  continued: true,
});
doc.fillColor(MUTED).text("   |   ", { continued: true });
doc.fillColor(LINK).text("leetcode.com/u/SarthakShaw07", {
  link: "https://leetcode.com/u/SarthakShaw07/",
});

// Summary
sectionHeading("Summary");
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(MUTED)
  .text(
    "Computer Science and Business Systems undergraduate at Academy of Technology (MAKAUT), passionate about software development, programming, and building practical technology-driven solutions. Continuously strengthening problem-solving fundamentals while exploring AI-powered applications and IoT-based connected systems.",
    { width: contentWidth, lineGap: 2 }
  );

// Education
sectionHeading("Education");
const eduY = doc.y;
doc
  .font("Helvetica-Bold")
  .fontSize(9.5)
  .fillColor(INK)
  .text(
    "Academy of Technology — B.Tech in Computer Science & Business Systems",
    doc.page.margins.left,
    eduY,
    { width: contentWidth - 120 }
  );
const afterTitleY = doc.y;
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(MUTED)
  .text(
    "2025 – 2029 (Expected)",
    doc.page.margins.left + contentWidth - 120,
    eduY,
    { width: 120, align: "right" }
  );

doc.x = doc.page.margins.left;
doc.y = Math.max(afterTitleY, eduY + 13) + 1.5;
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(MUTED)
  .text(
    "Affiliated with Maulana Abul Kalam Azad University of Technology (MAKAUT)  |  2nd Year – 3rd Semester",
    doc.page.margins.left,
    doc.y,
    { width: contentWidth }
  );
doc.moveDown(0.18);
doc
  .font("Helvetica-Bold")
  .fontSize(9)
  .fillColor(INK)
  .text("Relevant Coursework: ", doc.page.margins.left, doc.y, {
    width: contentWidth,
    continued: true,
  })
  .font("Helvetica")
  .fillColor(MUTED)
  .text("Data Structures, Programming, Mathematics, Database Management");

doc.moveDown(0.32);
const school12Y = doc.y;
doc
  .font("Helvetica-Bold")
  .fontSize(9)
  .fillColor(INK)
  .text(
    "Higher Secondary Education (Class 12)",
    doc.page.margins.left,
    school12Y,
    { width: contentWidth - 135 }
  );
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(MUTED)
  .text("CBSE Board  |  62.20%", doc.page.margins.left + contentWidth - 135, school12Y, {
    width: 135,
    align: "right",
  });

doc.x = doc.page.margins.left;
doc.y = school12Y + 13;
const school10Y = doc.y;
doc
  .font("Helvetica-Bold")
  .fontSize(9)
  .fillColor(INK)
  .text(
    "Secondary Education (Class 10)",
    doc.page.margins.left,
    school10Y,
    { width: contentWidth - 135 }
  );
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(MUTED)
  .text("ICSE Board  |  78.98%", doc.page.margins.left + contentWidth - 135, school10Y, {
    width: 135,
    align: "right",
  });
doc.x = doc.page.margins.left;
doc.y = school10Y + 12;

// Technical Skills
sectionHeading("Technical Skills");
const skillRows = [
  ["Programming Languages:", "C, C++, Java, Python"],
  ["Web Fundamentals:", "HTML5, CSS3"],
  ["Developer Tools & Deployment:", "Git, GitHub, VS Code, Docker, Vercel"],
  [
    "AI & Connected Systems:",
    "OpenAI API, Prompt Engineering, Machine Learning, ESP32, MQTT",
  ],
];
for (const [label, value] of skillRows) {
  doc
    .font("Helvetica-Bold")
    .fontSize(9)
    .fillColor(INK)
    .text(`${label} `, { continued: true })
    .font("Helvetica")
    .fillColor(MUTED)
    .text(value, { lineGap: 1.5 });
  doc.moveDown(0.1);
}

// Projects
sectionHeading("Projects");

function projectHeader(title, statusText) {
  const y = doc.y;
  doc
    .font("Helvetica-Bold")
    .fontSize(9.5)
    .fillColor(INK)
    .text(title, doc.page.margins.left, y, {
      width: contentWidth - 125,
    });
  doc
    .font("Helvetica-Bold")
    .fontSize(8)
    .fillColor(MUTED)
    .text(statusText, doc.page.margins.left + contentWidth - 125, y + 1, {
      width: 125,
      align: "right",
    });
  doc.y = Math.max(doc.y, y + 12.5);
  doc.x = doc.page.margins.left;
}

projectHeader("Vibe Coded Portfolio Website (sarthakshaw.in)", "LIVE");
bullet(
  "Multi-route developer portfolio built with AI-assisted workflows, scroll-reactive marquee, interactive timeline, and ATS resume PDF."
);
const repoY = doc.y;
doc.font("Helvetica").fontSize(8.8).fillColor(MUTED).text("•", doc.page.margins.left + 6, repoY);
doc
  .font("Helvetica")
  .fontSize(8.8)
  .fillColor(MUTED)
  .text("Stack: Next.js, TypeScript, Tailwind CSS, Motion, Vercel  |  Repo: ", doc.page.margins.left + 15, repoY, {
    width: contentWidth - 15,
    continued: true,
  })
  .fillColor(LINK)
  .text("github.com/SarthakShaw01/portfolio_v2", {
    link: "https://github.com/SarthakShaw01/portfolio_v2",
  });
doc.moveDown(0.25);

projectHeader("NEXA — Personal AI Assistant", "IN DEVELOPMENT");
bullet(
  "Ongoing personal AI assistant exploring intelligent interactions and connected hardware workflows (Python, FastAPI, OpenAI API, MQTT, ESP32, React)."
);
doc.moveDown(0.18);

projectHeader("ATTENDIQ — Academic Attendance & Productivity System", "UPCOMING · 8 MAR 2027");
bullet(
  "Planned 7-phase Android mobile application to digitize academic attendance tracking and analytics (Flutter, Dart, Python, REST API)."
);
doc.moveDown(0.18);

projectHeader("SwiftCraft Studios — Local Shop Digital Solutions", "SIDE VENTURE");
const scY = doc.y;
doc.font("Helvetica").fontSize(8.8).fillColor(MUTED).text("•", doc.page.margins.left + 6, scY);
doc
  .font("Helvetica")
  .fontSize(8.8)
  .fillColor(MUTED)
  .text(
    "Occasional side-hustle helping local shops go online via websites and workflow automations.  ",
    doc.page.margins.left + 15,
    scY,
    { width: contentWidth - 15, continued: true }
  )
  .fillColor(LINK)
  .text("swiftcraftstudios.in", {
    link: "https://www.swiftcraftstudios.in/",
    continued: true,
  })
  .fillColor(MUTED)
  .text("  |  ", { continued: true })
  .fillColor(LINK)
  .text("github.com/SarthakShaw01/swiftcraft-showcase", {
    link: "https://github.com/SarthakShaw01/swiftcraft-showcase",
  });

// Independent Engineering & Learning
sectionHeading("Hands-On Learning & Engineering Practice");
bullet(
  "Independent Engineering: Building personal web, AI, and hardware prototypes alongside occasional local-shop digital solutions via SwiftCraft Studios."
);
bullet(
  "Academic Practicals & DSA: Implementing core algorithms and data structures in C, C++, and Java alongside LeetCode problem solving (SarthakShaw07) and database modeling."
);

// Extracurricular
sectionHeading("Extracurricular Achievements");
bullet(
  "Shotokan Karate — Black Belt: Earned through years of disciplined training, consistency, and technical precision."
);

doc.end();

stream.on("finish", () => {
  console.log(`Generated ATS resume PDF at ${outPath}`);
});
