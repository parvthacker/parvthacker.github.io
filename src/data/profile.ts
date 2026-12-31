// Everything on the site that is not a paper or a project lives here.
// This file is public (it goes into the git repo), so nothing held may be written in it.

export type Link = { label: string; href: string };
// A run of text with links in it.
export type Seg = string | { text: string; href: string };

export const profile = {
  name: "Parv Thacker",
  role: "M.Tech student in Artificial Intelligence",
  place: "IIT Gandhinagar",
  // The browser-tab title of the home page, which is also the headline of a search result.
  siteTitle: "Parv Thacker · M.Tech in AI, IIT Gandhinagar",
  // Institutions and topics, for the structured data search engines read (see src/lib/seo.ts).
  affiliation: { name: "Indian Institute of Technology Gandhinagar", href: "https://iitgn.ac.in/" },
  alumniOf: [{ name: "Nirma University", href: "https://nirmauni.ac.in/" }],
  topics: [
    "Machine learning for health sensing",
    "Self-supervised learning for time series",
    "Sleep health monitoring",
    "Wearable sensing",
    "Large language models",
  ],
  // Used for the page description that search engines and link previews show.
  description:
    "Parv Thacker is an M.Tech student in Artificial Intelligence at IIT Gandhinagar, working on machine learning for health sensing.",

  bio: [
    [
      "Second-year M.Tech student in Artificial Intelligence at ",
      { text: "IIT Gandhinagar", href: "https://iitgn.ac.in/" },
      ", working with ",
      { text: "Prof. Nipun Batra", href: "https://nipunbatra.github.io/" },
      " in the ",
      { text: "Sustainability Lab", href: "https://sustainability-lab.github.io/" },
      ". Research on sleep health, where the aim is to monitor sleep without attaching sensors to the person.",
    ],
    [
      "Also self-supervised learning for sensor time series, ",
      { text: "published at IEEE DSAA 2026", href: "/research/signal-descriptors/" },
      ", with an oral presentation of an earlier version at the MILETS workshop, KDD 2026.",
    ],
    [
      "Previously B.Tech in Computer Science at Nirma University. Teaching assistant for Algorithms and Deep Learning at IIT Gandhinagar.",
    ],
  ] as Seg[][],

  // Interests, with a link to the lab's page for this area. Shown on the Research page.
  researchLine: [
    "Machine learning for health sensing, self-supervised learning for time series, and safer, better-grounded LLMs. The lab work sits under ",
    { text: "health sensing", href: "https://sustainability-lab.github.io/research.html#health" },
    " at the Sustainability Lab.",
  ] as Seg[],

  email: "parv.thacker@iitgn.ac.in",
  // Shown next to the Email button on the home page, and in the footer.
  links: [
    { label: "GitHub", href: "https://github.com/parvthacker" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/parv-thacker" },
    { label: "ORCID", href: "https://orcid.org/0009-0008-4813-6640" },
  ] as Link[],
  lab: { label: "Sustainability Lab", href: "https://sustainability-lab.github.io/" },
  // Set this to { label: "CV", href: "/cv.pdf" } once the public CV is in public/. Until then no CV link is shown.
  cv: undefined as Link | undefined,

  // Newest first. The months are the ones on the lab's public news page. News is shown on the home page only.
  news: [
    {
      date: "Sep 2026",
      iso: "2026-09",
      text: [
        { text: "Efficient Time Series SSL via Signal Descriptors", href: "/research/signal-descriptors/" },
        " accepted at IEEE DSAA 2026.",
      ],
    },
    {
      date: "Jun 2026",
      iso: "2026-06",
      text: ["Oral presentation of an earlier version at the MILETS workshop, KDD 2026."],
    },
    { date: "Jan 2026", iso: "2026-01", text: ["IndiaAI M.Tech Fellowship awarded, for the thesis on sleep health."] },
    { date: "2025", iso: "2025", text: ["Started the M.Tech at IIT Gandhinagar and joined the Sustainability Lab."] },
  ] as { date: string; iso: string; text: Seg[] }[],

  // The public stand-in for work that is under review. The full entry lives in src/content/held/,
  // and replaces this one in the local preview.
  underReview: {
    title: "Contactless sleep monitoring",
    status: "Under review",
    text: "A paper from the sleep health work at the Sustainability Lab.",
  },

  thesis: {
    title: "SwasthaNidra: Edge-AI for Sleep Health in Resource-Limited Settings",
    status: "M.Tech thesis, ongoing",
    text: "Extends the lab's contactless sleep monitoring work to sleep staging, with small models that can run on the device itself. Supported by the IndiaAI Fellowship.",
  },

  experience: [
    {
      years: "2025 – present",
      role: "Graduate researcher",
      org: "Sustainability Lab, IIT Gandhinagar",
      text: "Advised by Prof. Nipun Batra. Sleep health sensing and self-supervised learning for time series.",
    },
    {
      years: "2025 – present",
      role: "Teaching assistant",
      org: "IIT Gandhinagar",
      text: "Algorithms (undergraduate) and Deep Learning.",
    },
    {
      years: "2024",
      role: "IoT intern, data analytics",
      org: "Eleics Design Pvt. Ltd.",
      text: "Cleaned and analysed smart-meter readings, and compared SVR, ARIMA and XGBoost forecasters.",
    },
    {
      years: "2022 – present",
      role: "Automation and IT, part-time",
      org: "Kaizen Career Academy",
      text: "Built a Streamlit question-paper tool over a SQLite question bank, a tool that splits Word question banks into single questions, and 30+ VBA macros for office work.",
    },
  ],

  education: [
    {
      years: "2025 – 2027",
      degree: "M.Tech in Artificial Intelligence",
      school: "IIT Gandhinagar",
      text: "CPI 9.67 / 10. Advised by Prof. Nipun Batra.",
    },
    {
      years: "2021 – 2025",
      degree: "B.Tech in Computer Science and Engineering",
      school: "Institute of Technology, Nirma University",
      text: "CGPA 8.71 / 10.",
    },
  ],

  awards: [
    {
      title: "IndiaAI Fellowship",
      text: "IndiaAI Mission, Govt. of India. For the M.Tech thesis SwasthaNidra.",
    },
    {
      title: "Team lead, Smart India Hackathon 2022",
      text: "University nominee for the national finals.",
    },
    {
      title: "Team lead, MINeD Hackathon 2024",
      text: "Resume parser on the Revelio Labs track, team of 5.",
    },
  ],

  skills: [
    { group: "Languages", items: ["Python", "C", "C++", "Java", "SQL"] },
    {
      group: "Machine learning",
      items: [
        "PyTorch",
        "Hugging Face Transformers",
        "QLoRA",
        "FAISS",
        "scikit-learn",
        "TSFEL",
        "YOLOv8",
        "OpenCV",
        "SHAP",
        "LIME",
      ],
    },
    {
      group: "Data and tools",
      items: ["pandas", "NumPy", "PySpark", "Hadoop", "Git", "Linux", "LaTeX", "Streamlit", "Gradio"],
    },
  ],

  // Smaller projects that get a line each on the Projects page, not a page of their own.
  more: [
    {
      title: "Movie-review sentiment pipeline",
      context: "Big Data Analytics course, team of 4, 2024",
      text: "A PySpark job that cleaned 2.57M raw reviews into 1.7M records, scored with VADER through Hadoop Streaming.",
    },
    {
      title: "Code-generation toolkit",
      context: "Compiler Construction course, individual, 2024",
      text: "A Streamlit app that produces three-address code with backpatching, and translates C to Python and HTML to LaTeX.",
    },
    {
      title: "CPU-scheduling simulator",
      context: "Operating Systems course, individual, 2023",
      text: "Six scheduling algorithms in C with Gantt charts, plus Banker's algorithm and page replacement.",
    },
    {
      title: "Hotel network and ARQ over sockets",
      context: "Computer Networks course, team of 2, 2023",
      text: "A 146-device network in Cisco Packet Tracer, and stop-and-wait and sliding-window ARQ over TCP sockets in C.",
    },
    {
      title: "Resume parser",
      context: "MINeD Hackathon 2024, team lead of 5",
      text: "Splits PDF and DOCX resumes into sections and maps job titles to O*NET titles and SOC codes.",
    },
  ],

  updated: "December 2026",
};

export type Profile = typeof profile;
