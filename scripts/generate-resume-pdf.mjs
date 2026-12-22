import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";

const outDir = path.join(process.cwd(), "public", "resume");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "Sarthak_Shaw_Resume.pdf");

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 42, bottom: 40, left: 46, right: 46 },
  info: {
    Title: "Sarthak Shaw — Resume",
    Author: "Sarthak Shaw",
    Subject: "Aspiring Software Developer | B.Tech CSBS",
    Keywords:
      "Sarthak Shaw, Software Developer, B.Tech CSBS, Academy of Technology, Python, C++, Java, AI, IoT",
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
  doc.moveDown(0.75);
  const y = doc.y;
  doc
    .font("Helvetica-Bold")
    .fontSize(10.5)
    .fillColor(INK)
    .text(title.toUpperCase(), doc.page.margins.left, y, {
      characterSpacing: 0.9,
    });
  const lineY = doc.y + 3;
  doc
    .moveTo(doc.page.margins.left, lineY)
    .lineTo(doc.page.margins.left + contentWidth, lineY)
    .lineWidth(0.8)
    .strokeColor(RULE)
    .stroke();
  doc.y = lineY + 7;
}

function bullet(text) {
  const startX = doc.page.margins.left;
  const bulletX = startX + 6;
  const textX = startX + 16;
  const y = doc.y;

  doc.font("Helvetica").fontSize(9.5).fillColor(INK).text("•", bulletX, y);
  doc
    .font("Helvetica")
    .fontSize(9.5)
    .fillColor(MUTED)
    .text(text, textX, y, {
      width: contentWidth - 16,
      lineGap: 2,
    });
  doc.moveDown(0.2);
}

// Header
doc
  .font("Helvetica-Bold")
  .fontSize(21)
  .fillColor(INK)
  .text("SARTHAK SHAW", { characterSpacing: 0.6 });

doc
  .font("Helvetica-Bold")
  .fontSize(10.5)
  .fillColor(MUTED)
  .text(
    "Aspiring Software Developer  |  B.Tech CSBS  |  Open to Internship Opportunities"
  );

doc.moveDown(0.35);

// Contact line 1
doc.font("Helvetica").fontSize(9).fillColor(MUTED);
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
doc.moveDown(0.15);
doc.font("Helvetica").fontSize(9).fillColor(LINK);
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
  .fontSize(9.5)
  .fillColor(MUTED)
  .text(
    "Computer Science and Business Systems undergraduate at Academy of Technology (MAKAUT), passionate about software development, programming, and building practical technology-driven solutions. Continuously strengthening problem-solving fundamentals while exploring AI-powered applications and IoT-based connected systems.",
    { width: contentWidth, lineGap: 2.5 }
  );

// Education
sectionHeading("Education");
const eduY = doc.y;
doc
  .font("Helvetica-Bold")
  .fontSize(10)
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
  .fontSize(9.5)
  .fillColor(MUTED)
  .text(
    "2025 – 2029 (Expected)",
    doc.page.margins.left + contentWidth - 120,
    eduY,
    { width: 120, align: "right" }
  );

doc.x = doc.page.margins.left;
doc.y = Math.max(afterTitleY, eduY + 15) + 2;
doc
  .font("Helvetica")
  .fontSize(9.5)
  .fillColor(MUTED)
  .text(
    "Affiliated with Maulana Abul Kalam Azad University of Technology (MAKAUT)  |  2nd Year – 3rd Semester",
    doc.page.margins.left,
    doc.y,
    { width: contentWidth }
  );
doc.moveDown(0.25);
doc
  .font("Helvetica-Bold")
  .fontSize(9.5)
  .fillColor(INK)
  .text("Relevant Coursework: ", doc.page.margins.left, doc.y, {
    width: contentWidth,
    continued: true,
  })
  .font("Helvetica")
  .fillColor(MUTED)
  .text("Data Structures, Programming, Mathematics, Database Management");

doc.moveDown(0.5);
const schoolY = doc.y;
doc
  .font("Helvetica-Bold")
  .fontSize(9.5)
  .fillColor(INK)
  .text(
    "Higher Secondary Education (Class 12)",
    doc.page.margins.left,
    schoolY,
    { width: contentWidth - 115 }
  );
doc
  .font("Helvetica")
  .fontSize(9.5)
  .fillColor(MUTED)
  .text("CBSE Board", doc.page.margins.left + contentWidth - 115, schoolY, {
    width: 115,
    align: "right",
  });
doc.x = doc.page.margins.left;
doc.y = schoolY + 14;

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
    .fontSize(9.5)
    .fillColor(INK)
    .text(`${label} `, { continued: true })
    .font("Helvetica")
    .fillColor(MUTED)
    .text(value, { lineGap: 2 });
  doc.moveDown(0.15);
}

// Projects
sectionHeading("Projects (In Development)");

const p1Y = doc.y;
doc
  .font("Helvetica-Bold")
  .fontSize(10)
  .fillColor(INK)
  .text("NEXA — Personal AI Assistant", doc.page.margins.left, p1Y, {
    width: contentWidth - 105,
  });
doc
  .font("Helvetica-Bold")
  .fontSize(8.5)
  .fillColor(MUTED)
  .text("IN DEVELOPMENT", doc.page.margins.left + contentWidth - 105, p1Y + 1, {
    width: 105,
    align: "right",
  });
doc.y = Math.max(doc.y, p1Y + 14);
doc.x = doc.page.margins.left;
bullet(
  "Ongoing personal AI assistant project exploring intelligent interactions, automation, and connected hardware-software workflows."
);
bullet(
  "Core & planned architecture modules: Python, FastAPI, OpenAI API, MQTT, ESP32, and React."
);

doc.moveDown(0.35);
const p2Y = doc.y;
doc
  .font("Helvetica-Bold")
  .fontSize(10)
  .fillColor(INK)
  .text("WhatsApp AI Automation — Salon", doc.page.margins.left, p2Y, {
    width: contentWidth - 105,
  });
doc
  .font("Helvetica-Bold")
  .fontSize(8.5)
  .fillColor(MUTED)
  .text("IN DEVELOPMENT", doc.page.margins.left + contentWidth - 105, p2Y + 1, {
    width: 105,
    align: "right",
  });
doc.y = Math.max(doc.y, p2Y + 14);
doc.x = doc.page.margins.left;
bullet(
  "Ongoing business automation initiative exploring AI-assisted customer inquiry handling and salon workflow automation via WhatsApp."
);
bullet(
  "Focused on structured conversation routing, reducing manual scheduling delays, and reliable staff handoff design."
);

// Independent Engineering & Learning
sectionHeading("Hands-On Learning & Engineering Practice");
bullet(
  "Independent Project Development: Designing end-to-end software prototypes, API routing concepts, and automation workflows."
);
bullet(
  "Academic Practicals: Implementing core algorithms and data structures in C, C++, and Java alongside relational database modeling."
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
