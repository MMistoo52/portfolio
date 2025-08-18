const site = {
  // Basic profile
  name: "Mohamad Misto",
  role: "Advanced Mobile Technician • Full-Stack Developer",
  location: "Winnipeg, MB",
  email: "Mohamad_mistoo@hotmail.com",

  // Socials (used across the site)
  github: "MMistoo52",
  linkedin: "mohamad-misto-139b0120b",

  // One-line summary
  summary:
    "Advanced Mobile Technician with 12+ years of board-level repair and micro-soldering experience, now building full-stack web apps with React, Node, and modern tooling.",

  // Skills (showed as chips)
  skills: [
    "React & JavaScript (ES2023)",
    "Node.js & Express",
    "HTML5 & CSS3 / Responsive Design",
    "SQL (PostgreSQL) & MongoDB",
    "Git & GitHub / CI with GitHub Actions",
    "Electronics repair & micro-soldering",
    "Diagnostics, customer service, operations"
  ],

  // Work experience (most recent first)
  experience: [
    {
      company: "MB PRO TECH",
      role: "Founder & Lead Technician",
      start: "2025-07",
      end: "Present",
      points: [
        "Launched a repair shop in Winnipeg specializing in advanced board-level diagnostics and micro-soldering.",
        "Oversee operations, customer experience, and quality control for device repairs."
      ]
    },
    {
      company: "Mobile Tech Lab",
      role: "Advanced Mobile Technician",
      start: "2022-03",
      end: "2024-07",
      points: [
        "Performed complex repairs for smartphones, laptops, and gaming consoles (water damage, Face/Touch ID, charging IC).",
        "Improved turnaround time by standardizing diagnostics and parts workflows."
      ]
    },
    {
      company: "Self-employed",
      role: "Cellphone Repair & Maintenance",
      start: "2014-01",
      end: "2022-01",
      points: [
        "Repaired hardware/software issues: screens, cameras, speakers, charging ports, batteries.",
        "Built reputation for reliable service and data-safe practices."
      ]
    }
  ],

  // Education (use YYYY-MM; “Present” also supported)
  education: [
    {
      school: "Robertson College, Winnipeg",
      credential: "Diploma in Full-Stack Web Development",
      start: "2024-12",
      end: "2025-12",
      details: [
        "Focused on web development, databases, and responsive applications."
      ]
    },
    {
      school: "University of Damascus",
      credential: "Diploma in English Literature",
      start: "2009-09",
      end: "2015-06",
      details: []
    },
    {
      school: "University of Aleppo",
      credential: "Diploma in Kurdish Literature (incomplete)",
      start: "2009-12",
      end: "2012-12",
      details: []
    },
    {
      school: "Jaladat Baderkhan Institute",
      credential: "Diploma in Kurdish Literature",
      start: "2007-12",
      end: "2009-12",
      details: []
    }
  ]
}

export default site
