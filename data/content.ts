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
    "I’m a biomedical engineer from UET Lahore, working on the computational side of medicine.",
    "Most recently, I was a Mitacs Globalink Research Intern at the University of New Brunswick, Canada.",
  ],
  status:
    "Mitacs Globalink Research Internship · IBME, University of New Brunswick · Jun – Sep 2026",
  contact: {
    email: "fatimaahsan1210@gmail.com",
    // Kept off the website for privacy (it is still in the CV PDF).
    phone: null as string | null,
    // Add your Medium profile link here, e.g. "https://medium.com/@yourname".
    medium: null as string | null,
    linkedin: "https://linkedin.com/in/fatima-ahsan10",
    github: "https://github.com/fatimaahsan10",
  },
  // OPTIONAL: add a local path such as /headshot.jpg, /cv.pdf, or /fyp-photo.jpg.
  headshot: "/headshot.jpg" as string | null,
  headshotAlt: "Fatima Ahsan",
  cvUrl: "/Fatima_Ahsan_CV.pdf" as string | null,
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://fatimaahsan.vercel.app",
  seo: {
    title: "Fatima Ahsan | Biomedical Engineer & Healthcare AI",
    description:
      "Biomedical Engineer working across machine learning, medical diagnostics, and adaptive neurorehabilitation. Explore Fatima Ahsan’s research, projects, and experience.",
  },
  nav: [
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "research", label: "Research" },
    { id: "experience", label: "Experience" },
    { id: "achievements", label: "Achievements" },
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
            detail: "10 genes · LASSO + pathway validation",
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
      subtitle: "Final Year Project",
      summary:
        "End-to-end pipeline predicting Major Depressive Disorder from blood gene expression data. Differential expression analysis narrowed to a 10-gene panel via LASSO, validated through STRING and KEGG/GO pathway analysis, benchmarked across 6 classifiers (best: Logistic Regression, 78.6% accuracy, ROC-AUC 0.77), and deployed on biosensor data from 30 human subjects.",
      result: "78.6% accuracy · 10-gene panel",
      tags: ["ML", "Bioinformatics", "Diagnostics"],
      href: "https://github.com/fatimaahsan10/Major-Depressive-Disorder-Marker-Prediction-",
      featured: true,
      visual: "genes",
    },
    {
      title: "Hemo Scan",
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
      title: "Brain Tumor Detection",
      workflow: {
        image: {
          src: "/workflows/brain-workflow.jpg",
          originalSrc: "/workflows/brain-workflow.png",
          width: 1942,
          height: 809,
        },
        steps: [
          { title: "MRI image", detail: "Upload a brain scan" },
          { title: "Prepare image", detail: "Resize to 150 × 150 · normalize" },
          { title: "CNN inference", detail: "Tumor / no-tumor prediction" },
          { title: "Share results", detail: "Confidence · PDF report · audio" },
        ],
        sources: ["app.py"],
      },
      summary:
        "Custom CNN classifier (10.6M parameters) trained on 3,000 MRI brain scans, balanced across tumor and no-tumor classes. 98.2% validation accuracy after 5 epochs, built to support faster radiological triage.",
      result: "98.2% validation accuracy",
      tags: ["Deep Learning", "Medical Imaging"],
      href: "https://github.com/fatimaahsan10/BTD",
      visual: "brain",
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
        "A modular Python framework for studying how a controller can act while learning unknown system parameters. It combines iLQG-based dual control with online parameter estimation and model-predictive replanning, alongside a deterministic iLQR solver. A guided Streamlit interface supports model definition, validation, and simulation, with examples including dynamic pricing and a two-link robotic arm.",
      tags: ["Dual Control", "Optimal Control", "Python", "Streamlit"],
      codeUrl: "https://github.com/fatimaahsan10/Dual_Control_Plugin",
      // OPTIONAL: add a related paper, authors, venue, and year when confirmed.
      paperUrl: null,
      authors: null,
      venue: null,
      year: null,
    },
    {
      // PLACEHOLDER: replace this entry or duplicate it to add papers/projects.
      // Set isPlaceholder to false after supplying real content.
      title: "Research paper or project",
      kind: "Research paper",
      summary:
        "A space for a future research paper or project. Details and links will appear here when added.",
      tags: [],
      authors: null,
      venue: null,
      year: null,
      paperUrl: null,
      codeUrl: null,
      isPlaceholder: true,
    },
  ] as ResearchItem[],
  experience: [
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
        "Selected through a competitive, merit-based national process. Mitacs selects top-ranked undergraduates from eligible institutions across 19+ countries each cycle.",
        "Research under Dr. Jon Sensinger.",
        "Worked on applying curiosity-driven AI to spinal cord injury research.",
      ],
      href: "https://drive.google.com/file/d/15u8I49g3ngUvGcT8CfDABCoM8lTP2LKx/view?usp=sharing",
    },
    {
      title: "Biomedical Equipment Resource Centre (BERC)",
      organization: "BERC",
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
        "Learned the workflow of public hospitals across South, North, and Central regions.",
        "Collaborated with Complaint Management Engineers on biomedical equipment issues.",
        "Used Excel for data logging, report generation, and complaint tracking.",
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
      image: null as string | null,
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
      title: "Generative AI Application Developer",
      detail:
        "Top Performer · PakAngels x iCode Guru x Aspire Pakistan · Aug 2025",
      href: "https://drive.google.com/file/d/1YsR4bt0djf85JqxX7JMGtTv9flI27OFe/view?usp=sharing",
    },
    {
      title: "Pak Angels Generative AI Training",
      detail: "Mentors and Judges credential · HEC C2 cohort",
      href: "https://quiz.ideagist.com/ideagist-certificate?cert_hash=f0298f6593aab358",
    },
    {
      title: "Stanford Code in Place",
      detail: "Digital credential · Section Leader · 2025",
      href: "https://digitalcredential.stanford.edu/check/3896840066A2E62B466B1EE4D0E4745694490A304B062572E2F50C6293A31001K0xDcGFjTkRYSFhNTDhFYWY0SXRJZUdPV29lYWxRdEY4cGF1S29YUTJaK3NwZGhw",
    },
    {
      title: "What is Data Science",
      detail: "Coursera",
      href: "https://www.coursera.org/account/accomplishments/verify/VNLOBRUBI70Z",
    },
    {
      title: "CS50x Puzzle Day 2026",
      detail: "Harvard University",
      href: "https://cs50.harvard.edu/certificates/518407ec-c10c-42fa-b346-d0da638828c1",
    },
  ],
  skills: [
    {
      title: "AI & Machine Learning",
      items: [
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        "Generative AI",
        "Medical AI",
      ],
    },
    {
      title: "Biomedical Engineering",
      items: [
        "Biomedical Instrumentation",
        "Medical Devices & Equipment",
        "Signal Processing",
        "Patient Monitoring",
      ],
    },
    {
      title: "Research & Technical",
      items: [
        "Python (NumPy, SciPy, scikit-learn, PyTorch, XGBoost)",
        "MATLAB",
        "Data Analysis & Visualization",
        "R / Bioinformatics (STRING, Cytoscape)",
      ],
    },
    {
      title: "Research Interests",
      items: [
        "Curiosity-Driven AI",
        "Adaptive / Dual Control",
        "Neurorehabilitation",
        "Spinal Cord Injury Research",
      ],
    },
  ],
  teaching: [
    {
      title: "Section Leader, Code in Place",
      organization: "Stanford University",
      dates: "2025",
      bullets: [
        "Selected from nearly 2,000 applicants worldwide, joining a teaching team spanning 87 countries for a class of roughly 16,000 students.",
        "Mentored international students across Sri Lanka, India, Pakistan, Ghana, Argentina, Egypt, and Serbia.",
        "Guided students through introductory programming concepts and facilitated discussions and feedback on exercises.",
      ],
      href: "https://drive.google.com/file/d/1y1r0qEUWAquqOUJXz8niTMh7VaOQcXn7/view?usp=sharing",
      linkLabel: "Watch demo",
    },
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
    },
  ],
  closing: "Let’s build something that makes a difference.",
  closingDetail:
    "Open to conversations about healthcare AI, research opportunities, and meaningful collaborations.",
  labels: {
    projects: "Featured projects",
    research: "Exploring how intelligent systems learn.",
    about: "Engineering with purpose.",
    experience: "Research meets practice.",
    achievements: "Achievements & recognition",
    certificates: "Always learning.",
    skills: "A multidisciplinary toolkit.",
    teaching: "Knowledge grows when shared.",
  },
  ui: {
    heroEyebrow: "BIOMEDICAL ENGINEERING × ARTIFICIAL INTELLIGENCE",
    heroBuilt: ["Everything I’ve built is under", "Projects", "."],
    heroWriting: ["I’ve also started writing about what I learn on", "Medium", "."],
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
    researchDescription:
      "Research software, experiments, and a home for future publications.",
    researchPlaceholder: "Placeholder",
    readPaper: "Read paper",
    researchCode: "Explore code",
    projectsDescription:
      "From biological signals to intelligent systems. A selection of things I’ve built.",
    experienceEyebrow: "Experience",
    achievementsEyebrow: "Milestones",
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
