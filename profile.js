/*
 * Academic homepage content. Edit this file; no build step required.
 * Descriptions support Markdown: **bold**, *italic*, [label](https://example.com),
 * lists, code blocks and tables. Use template literals for multiline descriptions.
 * Raw HTML is displayed as text. Dates, names and URLs remain plain text.
 * Leave unused fields empty. Empty sections are hidden automatically.
 */
window.hollowProfile = {
  // Set displayName to your full academic name; alias is optional.
  // Optional Scholar, ORCID and LinkedIn links appear when filled.
  identity: {
    "displayName": "Ren Xiqing",
    "alias": "Also, you can call me Hollow.",
    "affiliation": [
      "Mechanical Engineering",
      "Zhejiang University"
    ],
    "portrait": "assets/avator.svg",
    "copyrightName": "Hollow Dobt",
    "links": {
      "library": "https://hollow.ink/notes/",
      "github": "https://github.com/HollowDobt",
      "email": "i@hollow.ink",
      "cv": "assets/cv.pdf",
      "scholar": "",
      "orcid": "",
      "linkedin": ""
    }
  },

  // Each string is a Markdown block. A single multiline string also works.
  // A newline (\n or a literal newline in a template string) makes a line break.
  // A blank line starts a new paragraph.
  about: [
    `I am an undergraduate in *Mechanical Engineering* at *Zhejiang University*. My research interests lie in **multi-agent systems** and **embodied intelligence**, particularly how autonomous agents acquire intrinsic goals and capabilities through continuous interaction with their environment and one another.\n\n My technical background bridges software and hardware, spanning *programming*, *control systems*, *mechanical design*, and *manufacturing*.`
  ],

  // A topic can be a string or { title, detail }; detail is optional.
  // Clicking a topic reveals its Markdown description.
  interests: [
    // {
    //   title: "Embodied intelligence and lifelong learning",
    //   detail: "How agents acquire new capabilities through sustained interaction while retaining earlier skills and behavioral continuity."
    // },
    // {
    //   title: "Intrinsic motivation and autonomous goal formation",
    //   detail: "How self-maintenance and internal state can give rise to intrinsic drives and goals of an agent’s own."
    // },
    // {
    //   title: "Self-models and agent identity",
    //   detail: "How an agent learns to distinguish itself from its environment and develop a persistent sense of its own boundary."
    // },
    // {
    //   title: "Multi-agent cooperation and organization",
    //   detail: "How specialized local policies coordinate, develop a division of labor, and form coherent collective behavior."
    // },
    // {
    //   title: "Dynamics and adaptive control",
    //   detail: "How physical dynamics and constraints shape the emergence of adaptive behavior."
    // }
  ],

  // Newest first. { date: "YYYY.MM", text: "", links: [{ label: "", url: "" }] }
  news: [],

  // { title: "", authors: "", venue: "", year: "", status: "",
  //   links: [{ label: "Paper", url: "" }, { label: "Code", url: "" }], image: "" }
  publications: [],

  // Research experience and independent projects. Fill supervisor and place as needed.
  // start/end or year, summary, details (bullets), image and links.
  // image: "assets/your-photo.jpg"; set false for a text-only entry.
  // A blank image path displays a placeholder. Optional imageAlt and imageCaption.
  // Direct link buttons: links: [{ label: "Paper", url: "" }, { label: "Code", url: "" }].
  // Only links with a nonempty label and URL are shown.
  research: [
    {
      "title": "Underwater articulated robot",
      "image": "",
      "imageAlt": "",
      "imageCaption": "",
      "supervisor": "Li Qiaofeng",
      "place": "PCI Lab, Zhejiang University",
      "summary": "Designed and built a modular underwater snake robot from scratch (covering mechanical structure, fabrication, electronics, and control software) to study adaptive locomotion.\n\n Following initial CPG-based swimming experiments, current work focuses on **fault-tolerant gait reorganization in multi-joint systems** under actuator failure and dynamic disturbances.",
      "links": [
        // { label: "Paper", url: "https://" },
        // { label: "Code", url: "a" },
        // { label: "Project", url: "" },
      ],
      "start": "Mar 2026",
      "end": "Present"
    },
    // {
    //   "title": "Multi-agent policies ",
    //   "image": "",
    //   "imageAlt": "",
    //   "imageCaption": "",
    //   "supervisor": "",
    //   "place": "",
    //   "year": "2026",
    //   "summary": "A planned experiment in strategy-game environments, progressively replacing rule-based controllers with specialized learning modules to study division of labor and coordination.",
    //   "links": []
    // }
  ],

  // { title: "", subtitle: "", location: "", start: "", end: "", details: [] }
  education: [
    {
      "title": "**Zhejiang University**",
      "subtitle": "*Bachelor* in *Mechanical Engineering*",
      "location": "Hangzhou, China",
      "start": "Sep 2024",
      "end": "Jun 2028 (Expected)",
      "details": []
    }
  ],

  // Internships, professional roles and other appointments. Same fields as education.
  experience: [],

  // Awards, scholarships, competition results and other academic achievements.
  // start/end describe the period; awarded is an optional exact award date.
  // For a one-time award, fill start only. Leave other fields empty if unused.
  // Example rows disappear automatically as soon as a real record is added.
  awards: [
    {
      title: "Zhongcaoji Scholarship",       // Award or achievement name
      issuer: "Zhejiang University",      // Awarding institution or competition organizer
      distinction: "", // e.g. award level, placement, or rank
      start: "",       // e.g. "Sep 2025"
      end: "",         // e.g. "Jun 2026"
      awarded: "Nov 2026",     // Optional date of conferment
      summary: "",     // Brief description of the achievement
      details: [],     // Optional additional facts
      links: [],       // { label: "Certificate", url: "assets/certificate.pdf" }
    },
    {
      title: "2025 China Agricultural Robot Competition",       // Award or achievement name
      issuer: "",      // Awarding institution or competition organizer
      distinction: "First Prize", // e.g. award level, placement, or rank
      start: "Sep 2025",       // e.g. "Sep 2025"
      end: "Oct 2025",         // e.g. "Jun 2026"
      awarded: "",     // Optional date of conferment
      summary: "",     // Brief description of the achievement
      details: [],     // Optional additional facts
      links: [],       // { label: "Certificate", url: "assets/certificate.pdf" }
    },
  ],

  // { title: "", subtitle: "", year: "", summary: "", links: [] }
  talks: [],

  // Teaching and mentoring. Same fields as talks.
  teaching: [],

  // Reviewing and organizing. Same fields as talks.
  service: [],
};
