export type Workflow = {
  image?: { src: string; originalSrc?: string; width: number; height: number };
  steps: { title: string; detail: string }[];
  loopLabel?: string;
  sources: string[];
};
export type Project = {
  title: string;
  subtitle?: string;
  summary: string;
  result: string;
  tags: string[];
  href: string;
  featured?: boolean;
  visual: "genes" | "scan" | "brain" | "audio" | "color";
  workflow: Workflow;
};
export type ResearchItem = {
  title: string;
  contribution?: string;
  kind: "Research project" | "Research paper";
  summary: string;
  tags: string[];
  authors?: string | null;
  venue?: string | null;
  year?: string | null;
  paperUrl?: string | null;
  codeUrl?: string | null;
  isPlaceholder?: boolean;
  workflow?: Workflow;
};
export type OrganizationLogoData = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sourceUrl: string;
};
type Entry = {
  title: string;
  organization: string;
  dates: string;
  bullets: string[];
  href?: string;
  linkLabel?: string;
  verifyHref?: string;
  logo?: OrganizationLogoData;
};
type Recognition = {
  title: string;
  description: string;
  href?: string;
  image?: string | null;
};
export const content = {
  name: "Fatima Ahsan",
  initials: "FA",
  headline: "Biomedical Engineer building healthcare solutions with AI.",
  // First screen: one plain line, then two short sentences.
  heroTitle: "I’m Fatima. I build healthcare solutions using AI.",
  heroIntro: [
    "I’m a biomedical engineer and prospective MS/PhD student, working on the computational side of medicine. I graduated from UET Lahore in 2026.",
    "I’m currently a remote Research Intern at the German Research Center for Artificial Intelligence (DFKI). Before that, I was a Mitacs Globalink Research Intern at the University of New Brunswick, Canada.",
  ],
  status:
    "Mitacs Globalink Research Internship · IBME, University of New Brunswick · Jun – Sep 2026",
  contact: {
    email: "fatimaahsan1002@gmail.com",
    // Kept off the website for privacy (it is still in the CV PDF).
    phone: null as string | null,
    // Add your Medium profile link here, e.g. "https://medium.com/@yourname".
    medium: "https://medium.com/@fatimaahsan1002" as string | null,
    linkedin: "https://linkedin.com/in/fatima-ahsan10",
    github: "https://github.com/fatimaahsan10",
  },
  // OPTIONAL: add a local path such as /headshot.jpg, /cv.pdf, or /fyp-photo.jpg.
  headshot: "/headshot.jpg" as string | null,
  headshotAlt: "Fatima Ahsan",
  cvUrl: "/Fatima_Ahsan_CV.pdf" as string | null,
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://fatima-ahsan.vercel.app",
  seo: {
    title: "Fatima Ahsan | Biomedical Engineer & Healthcare AI",
    description:
      "Biomedical Engineer working across machine learning, medical diagnostics, and adaptive neurorehabilitation. Explore Fatima Ahsan’s research, projects, and experience.",
  },
  nav: [
    { id: "research", label: "Research" },
    { id: "projects", label: "Projects" },
    { id: "publications", label: "Publications" },
    { id: "writing", label: "Writing" },
    { id: "experience", label: "Experience" },
    { id: "achievements", label: "Achievements" },
    { id: "certifications", label: "Certifications" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ],
  about: [
    "I graduated in Biomedical Engineering from UET Lahore in 2026. I work on machine learning and AI for healthcare, mostly on the computational side. For my final year project, I predicted markers of major depressive disorder from gene expression data, which got me interested in genomics.",
    "From June to September 2026, I was a Mitacs Globalink Research Intern at the Institute of Biomedical Engineering, University of New Brunswick, Canada, working on curiosity-driven AI for spinal cord injury rehabilitation. I want to keep building AI tools that help patients and doctors.",
  ],
  focus: [
    "Biomedical Instrumentation",
    "Machine Learning",
    "Signal Processing",
    "Medical Devices",
    "Neurorehabilitation",
  ],
  education: {
    degree: "BS Biomedical Engineering",
    institution: "University of Engineering & Technology, Lahore",
    dates: "Dec 2022 – May 2026",
    grade: "3.446/4.0",
  },
  projects: [
    {
      title: "MDD Biomarker Prediction",
      workflow: {
        image: {
          src: "/workflows/mdd-workflow.jpg",
          originalSrc: "/workflows/mdd-workflow.png",
          width: 1942,
          height: 809,
        },
        steps: [
          { title: "Gene expression", detail: "Blood transcriptomic data" },
          {
            title: "Select biomarkers",
            detail: "162 shared DEGs → 20-gene panel · GO, KEGG, PPI",
          },
          {
            title: "Compare models",
            detail: "6 classifiers · cross-validation",
          },
          {
            title: "Screen for risk",
            detail: "Model applied to biosensor data",
          },
        ],
        sources: ["README.md", "Major Depressive Disorder final.ipynb"],
      },
      subtitle:
        "Final Year Project · Team of 4 · led the machine learning pipeline",
      summary:
        "Finding blood-based markers of major depressive disorder from public gene expression data. Differential expression and network analysis narrowed the data to a 20-gene candidate panel; six classifiers were compared (best: Logistic Regression, 78.6% accuracy), and the pipeline was tested on biosensor data from 30 subjects under ethical approval.",
      result: "20-gene candidate panel",
      tags: ["ML", "Bioinformatics", "Diagnostics"],
      href: "https://github.com/fatimaahsan10/Major-Depressive-Disorder-Marker-Prediction-",
      featured: true,
      visual: "genes",
    },
    {
      title: "Hemo Scan",
      subtitle:
        "Team lead · Team of 4 · pitched the idea and built the machine learning model",
      workflow: {
        image: {
          src: "/workflows/hemo-workflow.jpg",
          originalSrc: "/workflows/hemo-workflow.png",
          width: 1942,
          height: 809,
        },
        steps: [
          { title: "Fingernail image", detail: "Upload a hand or nail photo" },
          { title: "Prepare image", detail: "Resize to 224 × 224 · normalize" },
          {
            title: "Dual-head model",
            detail: "MobileNetV3 · class + regression",
          },
          {
            title: "Explain results",
            detail: "Anemia risk · Hb estimate · Grad-CAM",
          },
        ],
        sources: ["app.py"],
      },
      summary:
        "Dual-head MobileNetV3 model on fingernail images, jointly classifying anemia risk (Anemic / Borderline / Normal) and estimating hemoglobin via regression, with Grad-CAM heatmaps for clinical interpretability. Early-stage prototype on a small dataset. Winner, Most Innovative Solution, TurBio Hacks 2025.",
      result: "Most Innovative Solution · TurBio Hacks 2025",
      tags: ["AI", "Computer Vision", "Health"],
      href: "https://github.com/fatimaahsan10/Hemo_Scan",
      featured: true,
      visual: "scan",
    },
    {
      title: "AI Dental Copilot",
      workflow: {
        steps: [
          { title: "Upload", detail: "Dental images and symptoms" },
          { title: "Analyze", detail: "AI models and agents" },
          { title: "Guide", detail: "Insights and next steps" },
        ],
        sources: ["README.md"],
      },
      summary:
        "Oral health app where users upload dental images and symptoms to get AI-powered analysis, insights, and guidance. Built at the lablab.ai Internet of Agents Hackathon with Coral Protocol, OpenAI, LangChain, FastAPI, and React Native.",
      result: "Team of 6 · data and model training",
      tags: ["Healthcare AI", "Hackathon"],
      href: "https://github.com/muhammadfarooq85/AI-Dental-Copilot",
      visual: "audio",
    },
    {
      title: "ReadEase",
      workflow: {
        steps: [
          { title: "Paste text", detail: "Any passage to read" },
          { title: "Restyle", detail: "Dyslexia-friendly font and spacing" },
          { title: "Listen", detail: "gTTS · text to speech" },
        ],
        sources: ["app.py"],
      },
      summary:
        "Streamlit reading app for people with dyslexia. It shows pasted text in a dyslexia-friendly layout, with a dedicated font, larger letter and line spacing, and can read it aloud.",
      result: "Easier reading for dyslexia",
      tags: ["Accessibility", "Streamlit"],
      href: "https://github.com/fatimaahsan10/ReadEase",
      visual: "audio",
    },
    {
      title: "Low Vision Audio Reader",
      workflow: {
        image: {
          src: "/workflows/audio-workflow.jpg",
          originalSrc: "/workflows/audio-workflow.png",
          width: 1942,
          height: 809,
        },
        steps: [
          { title: "Image with text", detail: "Upload a page, sign, or menu" },
          { title: "Read the text", detail: "EasyOCR · English recognition" },
          { title: "Generate speech", detail: "gTTS · text to speech" },
          { title: "Read or listen", detail: "Extracted text + MP3 playback" },
        ],
        sources: ["app.py"],
      },
      summary:
        "Computer vision app that converts images of text and surroundings into spoken audio, built for visually impaired users.",
      result: "Images to spoken audio",
      tags: ["Computer Vision", "Accessibility"],
      href: "https://github.com/fatimaahsan10/Low-Vision-Audio-Reader",
      visual: "audio",
    },
    {
      title: "Color Blind Friendly Image Converter",
      workflow: {
        image: {
          src: "/workflows/color-workflow.jpg",
          originalSrc: "/workflows/color-workflow.png",
          width: 1942,
          height: 809,
        },
        steps: [
          { title: "Original image", detail: "Upload an image" },
          { title: "Choose a mode", detail: "Contrast or red-green shift" },
          {
            title: "Transform colors",
            detail: "LAB contrast (CLAHE) or HSV hue shift",
          },
          { title: "Preview & save", detail: "Enhanced image · PNG download" },
        ],
        sources: ["app.py"],
      },
      summary:
        "Converts images into color-blind-friendly palettes, making visual content more accessible.",
      result: "More accessible visual content",
      tags: ["Computer Vision", "Accessibility"],
      href: "https://github.com/fatimaahsan10/Color-Blind-Friendly-Image-Converter",
      visual: "color",
    },
  ] satisfies Project[],
  research: [
    {
      title: "Adaptive Dual Control: Learning While Acting",
      workflow: {
        image: {
          src: "/workflows/dual-workflow.jpg",
          originalSrc: "/workflows/dual-workflow.png",
          width: 1942,
          height: 809,
        },
        steps: [
          { title: "Current belief", detail: "State + parameter estimates" },
          { title: "Plan a control", detail: "iLQG · optimize the trajectory" },
          {
            title: "Act & observe",
            detail: "Apply one control · measure response",
          },
          { title: "Update belief", detail: "SPKF · refine estimates" },
        ],
        loopLabel: "Repeat: use the updated belief to replan the next action",
        sources: [
          "PYTHON/extensions/dual_control/main_outer_control_loop.py",
          "PYTHON/wizard/WIZARD_GUIDE.md",
        ],
      },
      kind: "Research project",
      summary:
        "A Python framework for adaptive dual control, where a controller acts while learning unknown system parameters. It combines iLQG-based dual control with online parameter estimation and model-predictive replanning, with a guided Streamlit interface for defining, validating and simulating models.",
      contribution:
        "Converted the lab’s MATLAB dual-control and system-identification codebase to Python with automated tests, verified it against the original solver, and reproduced a PhD thesis result. Built a generic plug-in architecture for iLQR/iLQG optimal control, used by other researchers at the institute, and added state-dependent safety constraints validated on a pendulum and a two-link robotic arm.",
      tags: ["Dual Control", "Optimal Control", "Python", "Streamlit"],
      codeUrl: "https://github.com/fatimaahsan10/Dual_Control_Plugin",
      // OPTIONAL: add a related paper, authors, venue, and year when confirmed.
      paperUrl: null,
      authors: null,
      venue:
        "Mitacs Globalink Research Internship · IBME, University of New Brunswick, Canada",
      year: null,
    },
  ] as ResearchItem[],
  // Highlight shown right after the first screen.
  highlight: {
    eyebrow: "Mitacs Globalink · Summer 2026",
    title: "Research internship in Canada",
    text: [
      "From June to September 2026, I worked at the Institute of Biomedical Engineering, University of New Brunswick, under Dr. Jon Sensinger, on curiosity-driven AI for spinal cord injury rehabilitation.",
      "I converted the lab’s dual-control codebase from MATLAB to Python and built it into a tested plugin (see Research).",
    ],
    photos: [
      {
        src: "/highlights/ibme-office.jpg",
        alt: "Fatima Ahsan with two people in an office at the Institute of Biomedical Engineering, UNB",
        caption: "At the Institute of Biomedical Engineering, UNB",
      },
      {
        src: "/highlights/lab-desk.jpg",
        alt: "Fatima Ahsan working at a desk with a laptop and notes, equations on the whiteboard behind her",
        caption: "Working in the lab at IBME, UNB",
      },
      {
        src: "/highlights/interns.jpg",
        alt: "Fatima Ahsan with a group of fellow interns",
        caption: "With fellow interns",
      },
    ],
  },
  // Publications: authors listed in the paper's order; "highlight" is shown in bold.
  publications: [
    {
      title:
        "Bioinformatics Identification of Candidate Blood Biomarkers for Major Depressive Disorder",
      authors: [
        "Hadia Sohail",
        "Fatima Ahsan",
        "Anisa Faheem",
        "Aiman Rasheed",
      ],
      highlight: "Fatima Ahsan",
      year: "2027",
      status: "In review",
      paperUrl: "/papers/ICIT2027_MDD_Blood_Biomarkers.pdf",
    },
  ],
  // Writing: newest first; show up to 3.
  writing: [
    {
      title: "Knowledge Graphs",
      date: "Dec 15, 2026",
      summary:
        "What knowledge graphs are, and how embedding models like DistMult and ComplEx learn from them.",
      readingTime: "4 min read",
      href: "https://medium.com/@fatimaahsan1002/knowledge-graphs-4ad22970cad9",
    },
  ],
  experience: [
    {
      title: "Research Intern (Remote)",
      organization:
        "German Research Center for Artificial Intelligence (DFKI), Smart Data & Knowledge Services, Germany",
      dates: "Dec 2026 – Present",
      logo: {
        src: "/logos/dfki.png",
        alt: "DFKI logo",
        width: 619,
        height: 517,
        sourceUrl: "https://www.dfki.de/build/iconSprite.svg#logo-small",
      },
      bullets: [
        "Research under Dr.-Ing. Muhammad Nabeel Asim.",
        "Working on machine learning and AI methods for bioinformatics.",
      ],
    },
    {
      title: "Mitacs Globalink Research Intern",
      organization:
        "Institute of Biomedical Engineering (IBME), University of New Brunswick, Canada",
      dates: "Jun 2026 – Sep 2026",
      logo: {
        src: "/logos/unb.png",
        alt: "University of New Brunswick logo",
        width: 195,
        height: 86,
        sourceUrl: "https://www.unb.ca/webcomps/_css/unb_logo.png",
      },
      bullets: [
        "Research under Dr. Jon Sensinger on applying curiosity-driven AI to spinal cord injury rehabilitation planning.",
        "Converted the lab’s dual-control and system-identification codebase from MATLAB to Python with automated tests, and reproduced a PhD thesis result.",
        "Built a generic plug-in architecture for iLQR/iLQG optimal control with a no-code Streamlit interface, used by other researchers at the institute.",
      ],
      href: "https://drive.google.com/file/d/15u8I49g3ngUvGcT8CfDABCoM8lTP2LKx/view?usp=sharing",
      verifyHref:
        "https://drive.google.com/file/d/1We56QGDMRJnpkh2PY364zAtS-ZRiHi4o/view?usp=sharing",
    },
    {
      title: "Section Leader, Code in Place",
      organization: "Stanford University",
      dates: "2025",
      logo: {
        src: "/logos/stanford.png",
        alt: "Stanford University logo",
        width: 513,
        height: 237,
        sourceUrl:
          "https://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/stanford-university-stacked.png",
      },
      bullets: [
        "Selected from nearly 2,000 applicants worldwide, joining a teaching team spanning 87 countries for a class of roughly 16,000 students.",
        "Mentored international students across Sri Lanka, India, Pakistan, Ghana, Argentina, Egypt, and Serbia.",
        "Guided students through programming concepts and facilitated discussions and feedback on exercises.",
      ],
      href: "https://drive.google.com/file/d/1y1r0qEUWAquqOUJXz8niTMh7VaOQcXn7/view?usp=sharing",
      linkLabel: "Watch demo",
      verifyHref:
        "https://digitalcredential.stanford.edu/check/3896840066A2E62B466B1EE4D0E4745694490A304B062572E2F50C6293A31001K0xDcGFjTkRYSFhNTDhFYWY0SXRJZUdPV29lYWxRdEY4cGF1S29YUTJaK3NwZGhw",
    },
    {
      title: "Summer Intern",
      organization: "Biomedical Equipment Resource Centre (BERC)",
      dates: "Jul 2025 – Aug 2025",
      logo: {
        src: "/logos/berc.png",
        alt: "Biomedical Equipment Resource Centre (BERC) logo",
        width: 144,
        height: 44,
        sourceUrl:
          "https://berc.pshealthpunjab.gov.pk/FrontAssets/images/logo.png",
      },
      bullets: [
        "Supported Complaint Management Engineers in resolving about 50 biomedical equipment complaints across public hospitals in South, North, and Central regions.",
        "Logged complaint and maintenance data in Excel for tracking and reporting.",
      ],
    },
    {
      title: "Biomedical Intern",
      organization: "Shalamar Hospital",
      dates: "Jun 2024 – Jul 2024",
      logo: {
        src: "/logos/shalamar.png",
        alt: "Shalamar Hospital logo",
        width: 210,
        height: 70,
        sourceUrl:
          "https://shalamarhospital.org.pk/wp-content/uploads/2022/10/cropped-cropped-cropped-sh-logo-1-e1668507609747.png",
      },
      bullets: [
        "Hands-on troubleshooting and maintenance of hospital biomedical equipment.",
        "Assisted in calibration and preventive maintenance of ventilators, dialysis machines, and patient monitors.",
        "Learned documentation and reporting procedures for regulatory compliance.",
      ],
    },
  ] satisfies Entry[],
  achievements: [
    {
      title: "TurBio Hacks 2025 Winner",
      description:
        "International biomedical hackathon, 245 participants, organized by Stanford iGEM with National Tsing Hua University, IIT Madras, and NUS. Hemo Scan recognized as Most Innovative Solution.",
      href: "https://drive.google.com/file/d/1PtcOrX-NUENpjQFWohB47ZzdUvRIZLil/view?usp=sharing",
    },
    {
      title: "2nd Position, Final Year Project",
      description:
        "MDD Biomarker Prediction, ranked among all Biomedical Engineering FYP groups, University of Engineering and Technology, Lahore.",
      image:
        "https://github.com/fatimaahsan10/Major-Depressive-Disorder-Marker-Prediction-/blob/main/Second%20Position%20in%20FYP%20hackathon.jpeg" as
          string | null,
    },
    {
      title: "Aspire Leaders Program Fellow",
      description:
        "Global leadership initiative supported by Harvard Business School. Modules on leadership, communication, and career growth.",
      href: "https://drive.google.com/file/d/1lRHZ8zpyBUYIHJYNxxVltFwPbuLOmdnz/view?usp=sharing",
    },
  ] satisfies Recognition[],
  certificates: [
    {
      title: "Mitacs Globalink Research Internship",
      detail: "Certificate of Program Completion · Mitacs · Sep 2026",
      href: "https://drive.google.com/file/d/1We56QGDMRJnpkh2PY364zAtS-ZRiHi4o/view?usp=sharing",
    },
    {
      title: "Generative AI Application Developer",
      detail:
        "Top Performer · PakAngels x iCode Guru x Aspire Pakistan · Aug 2025",
      href: "https://drive.google.com/file/d/1YsR4bt0djf85JqxX7JMGtTv9flI27OFe/view?usp=sharing",
    },
    {
      title: "Pak Angels Generative AI Training",
      detail:
        "Mentor and judge · evaluated and ranked student projects in the Generative AI hackathon · HEC C2 cohort",
      href: "https://quiz.ideagist.com/ideagist-certificate?cert_hash=f0298f6593aab358",
    },
    {
      title: "CS50x Puzzle Day 2026",
      detail: "Harvard University · solved 10/10 puzzles",
      href: "https://cs50.harvard.edu/certificates/518407ec-c10c-42fa-b346-d0da638828c1",
    },
  ],
  skills: [
    { title: "Programming", items: ["Python", "R", "MATLAB", "LaTeX"] },
    {
      title: "Machine learning",
      items: [
        "PyTorch",
        "TensorFlow",
        "scikit-learn",
        "XGBoost",
        "OpenCV",
        "pandas",
        "Matplotlib",
      ],
    },
    {
      title: "Bioinformatics",
      items: [
        "Bioconductor (limma, ComBat)",
        "STRING",
        "Cytoscape",
        "GO/KEGG enrichment",
      ],
    },
    {
      title: "Hardware & design",
      items: ["Arduino", "Proteus", "Fusion 360 (3D modelling)"],
    },
  ],
  teaching: [
    {
      title: "Volunteer Mentor, Online",
      organization: "Online",
      dates: "2025 – Present",
      bullets: [
        "Mentors 100+ underprivileged students in project work, problem-solving, and international hackathon participation.",
        "Delivered a dedicated session for Mitacs Globalink 2027 aspirants on the application process.",
      ],
      href: "https://drive.google.com/drive/folders/1gCSzPZn9MuY-Cs_HWJgcuTI4r0qmVdLi?usp=sharing",
      linkLabel: "View certificates",
      verifyHref: null as string | null,
    },
  ],
  closing: "Contact",
  closingDetail:
    "Open to conversations about healthcare AI, research opportunities, and meaningful collaborations.",
  labels: {
    projects: "Projects",
    publications: "Publications",
    writing: "Writing",
    research: "Research",
    about: "Engineering with purpose.",
    experience: "Experience",
    recognition: "Achievements",
    certifications: "Certifications",
    certificates: "Always learning.",
    skills: "Skills",
    teaching: "Knowledge grows when shared.",
  },
  ui: {
    heroEyebrow: "BIOMEDICAL ENGINEERING × ARTIFICIAL INTELLIGENCE",
    heroBuilt: ["Everything I’ve built is under", "Research", "."],
    heroBuiltSecond: "Projects",
    heroConnect: "Connect with me",
    viewProjects: "View Projects",
    getInTouch: "Get in Touch",
    downloadCv: "Download CV",
    heroTagline: "Engineering for human impact.",
    heroFootnote: "RESEARCH. BUILD. MAKE A DIFFERENCE.",
    scroll: "Scroll to explore",
    focus: "AREAS OF FOCUS",
    education: "Education",
    cgpa: "CGPA",
    aboutEyebrow: "A little about me",
    projectsEyebrow: "Selected work",
    researchEyebrow: "Research",
    researchDescription: "",
    researchPlaceholder: "Placeholder",
    readPaper: "Read paper",
    researchCode: "Explore code",
    projectsDescription:
      "From biological signals to intelligent systems. A selection of things I’ve built.",
    experienceEyebrow: "Experience",
    recognitionEyebrow: "Recognition",
    teachingHeading: "Teaching & mentorship",
    certificatesHeading: "Certificates",
    moreProjects: "More projects",
    certificatesEyebrow: "Certificates",
    skillsEyebrow: "Skills & expertise",
    teachingEyebrow: "Teaching & mentorship",
    current: "Current",
    selectionLetter: "View selection letter",
    certificate: "View certificate",
    photo: "View photo",
    verify: "Verify",
    connect: "LET’S CONNECT",
    copyrightTagline: "Biomedical engineering. Human impact.",
    backToTop: "Back to top ↑",
    github: "View on GitHub",
    workflow: "How it works",
    openWorkflow: "Open full-size diagram",
    featured: "Featured",
    visuals: {
      genes: "GENE EXPRESSION → INSIGHT",
      scan: "VISION → BETTER CARE",
      other: "ENGINEERING FOR ACCESS",
    },
  },
};
