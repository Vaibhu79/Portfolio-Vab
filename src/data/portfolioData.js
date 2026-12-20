import deepResearchCover from '../assets/deepresearch-cover.svg';
import ragChatbotCover from '../assets/rag-chatbot-cover.jpg';

export const personalDetails = {
  name: "Vaibhav Choubisa",
  title: "Gen/Agentic AI + React Native Full Stack",
  tagline: "Building scalable React Native mobile apps, full-stack web apps & Gen/Agentic AI systems.",
  location: "Udaipur, Rajasthan",
  email: "vaibhavchoubisa77@gmail.com",
  phone: "+91 9571477013",
  github: "https://github.com/Vaibhu79",
  linkedin: "https://www.linkedin.com/in/vaibhav-choubisa-606a69238/",
  twitter: "https://x.com/Vaibhav9327",
  bio: "Results-driven Gen/Agentic AI, React Native, and Full Stack Developer with hands-on experience building scalable cross-platform mobile applications, responsive web interfaces, and LLM-powered agentic workflows. Skilled in multi-agent orchestration with LangChain and LangGraph, grounded RAG/Q&A assistants with FastAPI and Groq, as well as end-to-end mobile engineering including real-time chat, booking systems, and role-based user flows."
};

export const skillsData = [
  {
    category: "Generative & Agentic AI",
    icon: "🤖",
    featured: true,
    skills: [
      "LangChain",
      "LangGraph",
      "Multi-Agent Systems",
      "RAG / Grounded Q&A",
      "LCEL Pipelines",
      "Tool Calling",
      "Groq API",
      "Tavily Search API",
      "Pydantic Structured Output",
      "Prompt Engineering",
      "Anti-Hallucination Guardrails",
      "BeautifulSoup Scraping",
      "PDF Parsing (pypdf)",
      "Streamlit"
    ]
  },
  {
    category: "Mobile Development",
    icon: "📱",
    skills: ["React Native", "React Navigation", "Push Notifications", "Role-Based Flows", "Real-Time Chat", "Geolocation API", "Booking Systems", "Android Studio"]
  },
  {
    category: "Frontend & Web",
    icon: "💻",
    skills: ["React.js", "Next.js", "JavaScript (ES6+)", "Tailwind CSS", "HTML5 & CSS3", "Bootstrap", "Responsive Design", "Atomic Design"]
  },
  {
    category: "Backend & Database",
    icon: "⚙️",
    skills: ["Node.js", "Express.js", "Python", "FastAPI", "MongoDB", "RESTful API Integration", "Dynamic Data Rendering"]
  },
  {
    category: "Tools & Security",
    icon: "🛠️",
    skills: ["Git & GitHub", "VS Code", "Postman", "Debugging", "Performance Optimization", "Encryption & Steganography", "Agile / Scrum"]
  }
];

export const experiencesData = [
  {
    id: 1,
    role: "React Native Developer",
    company: "I2R",
    location: "Vadodara, India",
    period: "Aug 2025 – Present",
    type: "Full-Time",
    highlights: [
      "Architected and delivered production-grade cross-platform mobile applications using React Native targeting Android devices.",
      "Engineered a full-featured Beauty & Beautician On-Demand app with dual user roles (Customer & Beautician), real-time booking, and location-based discovery.",
      "Implemented real-time in-app chat between customers and beauticians post-booking-confirmation using event-driven state management.",
      "Built a dynamic beautician dashboard featuring earnings tracking, accept/reject booking workflows, service listing management, and profile customization.",
      "Integrated RESTful APIs for product listings, booking flows, cart management, and order tracking using React Navigation.",
      "Optimized component re-rendering and improved mobile performance resulting in a significantly smoother user experience."
    ],
    technologies: ["React Native", "React Navigation", "Real-Time Chat", "REST APIs", "Event-Driven State", "Android"]
  },
  {
    id: 2,
    role: "Frontend Developer Intern",
    company: "Voldebug",
    location: "Remote",
    period: "Dec 2024 – Apr 2025",
    type: "Internship",
    highlights: [
      "Developed and shipped responsive frontend interfaces using React.js and Next.js for production web applications.",
      "Integrated third-party and internal REST APIs with dynamic data rendering, improving overall system efficiency and responsiveness.",
      "Built a reusable component library following Atomic Design principles, reducing future development time across team projects.",
      "Collaborated closely with backend engineers to establish seamless API contracts and ensure consistent data flow between client and server."
    ],
    technologies: ["React.js", "Next.js", "Atomic Design", "REST APIs", "JavaScript (ES6+)"]
  },
  {
    id: 3,
    role: "Cyber Security Intern",
    company: "IBM (AICTE)",
    location: "Remote",
    period: "Jan 2025 – Feb 2025",
    type: "Internship",
    highlights: [
      "Implemented encryption and decryption algorithms to simulate secure communication channels.",
      "Built a steganography-based application for embedding hidden messages within digital media files.",
      "Gained practical exposure to cybersecurity fundamentals including firewall configuration, threat modeling, and system hardening."
    ],
    technologies: ["Python", "Cyber Security", "Encryption", "Steganography", "System Hardening"]
  }
];

export const projectsData = [
  {
    id: 6,
    title: "DeepResearch Studio — Multi-Agent AI Research Assistant",
    subtitle: "LangChain Multi-Agent AI App",
    description: "An automated multi-agent deep research pipeline built with LangChain, LangGraph, and Groq LLM. Orchestrates specialized Search, Reader, Writer, and Critic agents to search the live web via Tavily, scrape full pages with BeautifulSoup, synthesize structured reports, and score quality inside an editorial dark-theme Streamlit UI.",
    category: "ai",
    image: deepResearchCover,
    technologies: ["LangChain", "LangGraph", "Groq API", "Tavily API", "LCEL", "Pydantic", "BeautifulSoup4", "Streamlit", "Python"],
    githubUrl: "https://github.com/Vaibhu79",
    liveUrl: "https://vab-deepresearch.streamlit.app/",
    highlights: ["4-Stage Search → Reader → Writer → Critic Pipeline", "Strict Pydantic Tool Schemas & Retry Guardrails", "Live Progress Stepper & Downloadable Markdown Reports"]
  },
  {
    id: 7,
    title: "Portfolio AI Chatbot — Resume-Grounded RAG Assistant",
    subtitle: "FastAPI & Groq AI Assistant",
    description: "A live AI interview assistant integrated directly into this portfolio website. Extracts resume data from PDF using pypdf, parses it into strict Pydantic JSON schemas via Groq LLM (openai/gpt-oss-120b), and answers recruiter questions strictly from verified candidate context with anti-hallucination guardrails.",
    category: "ai",
    image: ragChatbotCover,
    technologies: ["FastAPI", "Groq API", "RAG / Grounded Q&A", "Pydantic", "pypdf", "React.js", "Python", "REST APIs"],
    githubUrl: "https://github.com/Vaibhu79",
    liveUrl: null,
    highlights: ["PDF Resume Extraction & Structured JSON Parsing", "Anti-Hallucination Prompt & HR Interview Guardrails", "Floating React Widget with Local/Render API Routing"]
  },
  {
    id: 1,
    title: "Beauty & Beautician On-Demand App",
    subtitle: "React Native Mobile App",
    description: "A full-stack mobile application enabling customers to book beauticians for home-based services. Features dynamic dual-mode role toggle (Customer/Beautician), location-based discovery, real-time post-booking chat, and an earnings dashboard.",
    category: "mobile",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
    technologies: ["React Native", "React Navigation", "Real-Time Chat", "Geolocation API", "REST APIs"],
    githubUrl: "https://github.com/Vaibhu79",
    liveUrl: null,
    highlights: ["Dual Customer & Beautician Mode", "Real-time Booking & Chat", "Earnings & Analytics Dashboard"]
  },
  {
    id: 2,
    title: "React Native Grocery & Food Delivery App",
    subtitle: "Hybrid Mobile Application",
    description: "A unified mobile experience combining grocery shopping and food ordering into a single app. Built with category-based menu browsing, smooth cart management, real-time UI state updates, and dynamic inventory REST APIs.",
    category: "mobile",
    image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&q=80&w=800",
    technologies: ["React Native", "Cart Management", "REST APIs", "Android UI", "State Management"],
    githubUrl: "https://github.com/Vaibhu79",
    liveUrl: null,
    highlights: ["Unified Grocery & Food Order", "Dynamic Cart & Checkout", "Smooth Android List Rendering"]
  },
  {
    id: 3,
    title: "Eventico — Agency & Event Management App",
    subtitle: "Premium React Native App & CMS",
    description: "A premium event coordination and staff check-in app with role-based dashboard cards, event list filters, attendee details registry, access-point scan metrics, blog CMS, and an integrated QR check-in scanner with manual fallback.",
    category: "mobile",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800",
    technologies: ["React Native", "Zustand", "React Navigation", "QR Scanner", "TypeScript", "REST APIs"],
    githubUrl: "https://github.com/Vaibhu79",
    liveUrl: null,
    highlights: ["Role-Based Dashboards & Stacks", "Integrated QR-Code Check-In Scanner", "Clean Multi-Tab Event Editor & Blog CMS"]
  },
  {
    id: 4,
    title: "Modern Real Estate Listing Platform",
    subtitle: "React.js & Tailwind CSS App",
    description: "A fully responsive real estate discovery platform featuring property search, detailed property layout views, interactive inquiry contact forms, and smooth scroll animations for maximum user engagement.",
    category: "web",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800",
    technologies: ["React.js", "Tailwind CSS", "GSAP / Scroll Animations", "Property Inquiry Forms"],
    githubUrl: "https://github.com/Vaibhu79",
    liveUrl: null,
    highlights: ["Interactive Property Explorer", "Smooth Scroll Animations", "Property Inquiry System"]
  },
  {
    id: 5,
    title: "TMDB Movie Discovery Application",
    subtitle: "Dynamic React API App",
    description: "Dynamic movie browsing and search web application powered by the TMDB public API with real-time data rendering and user favorites feature with LocalStorage state persistence.",
    category: "web",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800",
    technologies: ["React.js", "TMDB API", "LocalStorage", "Search Filtering"],
    githubUrl: "https://github.com/Vaibhu79",
    liveUrl: null,
    highlights: ["Real-time TMDB API Integration", "LocalStorage Persistent Favorites", "Instant Keyword Search"]
  }
];

export const certificationsData = [
  {
    id: 5,
    title: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle University",
    year: "2026",
    validity: "Nov 10, 2026 – Nov 10, 2028",
    credentialId: "333193357AAI26OFA",
    featured: true,
    badgeColor: "from-red-600 to-orange-600",
    icon: "🤖",
    description: "Oracle Certified Foundations Associate credential recognizing foundational competency in Agentic AI concepts and systems."
  },
  {
    id: 1,
    title: "Cyber Security Certification",
    issuer: "IBM SkillsBuild",
    year: "2025",
    badgeColor: "from-blue-600 to-indigo-600",
    icon: "🛡️",
    description: "Certified in encryption algorithms, threat modeling, steganography, firewall configurations, and system hardening practices."
  },
  {
    id: 2,
    title: "Python for Beginners Certification",
    issuer: "Infosys Springboard",
    year: "2024",
    badgeColor: "from-emerald-500 to-teal-700",
    icon: "🐍",
    description: "Validation of core Python programming, data structures, object-oriented programming, and scripting fundamentals."
  },
  {
    id: 3,
    title: "C Programming Certification",
    issuer: "Great Learning",
    year: "2024",
    badgeColor: "from-purple-600 to-pink-600",
    icon: "💻",
    description: "Mastery of memory management, pointers, algorithm design, and core programming paradigms in C."
  },
  {
    id: 4,
    title: "Big Data & Hadoop Fundamentals",
    issuer: "Big Data University",
    year: "2023",
    badgeColor: "from-amber-500 to-orange-600",
    icon: "📊",
    description: "Understanding distributed storage, MapReduce concepts, HDFS architecture, and big data processing ecosystems."
  }
];

export const educationData = {
  degree: "BCA + MCA (Integrated 5-Year Program)",
  institution: "Parul University, Vadodara",
  period: "2021 – 2025",
  cgpa: "7.26",
  latestSgpa: "8.32",
  highSchool: "Saint Patrick Sr. Sec. School, Udaipur",
  highSchoolStream: "Commerce Stream (75.46%)"
};
