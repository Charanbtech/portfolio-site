export interface DeveloperConfig {
  name: string;
  fullName: string;
  title: string;
  tagline: string;
  description: string;
  focusTags: string[];
}

export interface ExperienceItem {
  position: string;
  company: string;
  employmentType?: string;
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: number;
  title: string;
  category: string;
  filterGroup: "XR & Unity" | "AI & Vision" | "Full-Stack & Edge";
  period?: string;
  association?: string;
  technologies: string;
  image: string;
  description: string;
  link?: string;
}

export interface HighlightItem {
  id: number;
  title: string;
  organization: string;
  period: string;
  badge: string;
  description: string;
}

export const config = {
  developer: {
    name: "CHARAN B",
    fullName: "CHARAN B",
    title: "XR Developer",
    tagline: "Building worlds you can step into.",
    description: "Virtual & mixed reality training · real-time interaction · computer vision",
    focusTags: ["Spatial Interaction", "C#", "XR Toolkit", "Blender", "Computer Vision"],
  } satisfies DeveloperConfig,
  social: {
    github: "Charanbtech",
    email: "charanbsd25@gmail.com",
    location: "Greater Coimbatore Area, Tamil Nadu",
  },
  about: {
    title: "About Me",
    description: [
      "I’m Charan, a developer from Tamil Nadu who builds worlds you can step into and the intelligence that makes them respond.",
      "I work across two fields that keep pulling toward each other. In XR, I build virtual and mixed reality experiences in Unity and C#. In AI, I work with deep learning and computer vision, building models that can read a gesture or understand what a camera sees.",
      "I like it most when the two meet: a hand gesture that switches on a lamp, a virtual room where you can practise something difficult before doing it for real. I work end to end, from modelling 3D assets in Blender to full-stack AI apps. I learn by building, and I care about the small details that make an experience feel real.",
    ],
    topSkills: [
      "Unity",
      "Virtual Reality (VR)",
      "Extended Reality (XR)",
      "Computer Vision",
      "Deep Learning",
    ],
  },
  experiences: [
    {
      position: "Unity Developer (Internship)",
      company: "IITM Pravartak Technologies Foundation",
      employmentType: "Internship",
      period: "Mar 2026 – Present · 10 mos",
      location: "Chennai, Tamil Nadu, India · On-site",
      description:
        "Building VR training applications in Unity as part of a three-member intern team, combining XR Interaction Toolkit, Blender 3D optimization, and webcam computer vision.",
      responsibilities: [
        "Developed a VR knee surgery simulator with live joint-angle measurement, guided step-by-step procedures, and surgical instrument interaction.",
        "Designed the training flow and core systems for VMARCH, a casualty care trainer based on the MARCH protocol, completing its first two modules.",
        "Built a gesture-controlled Unity experience using webcam hand tracking, used by leadership to inaugurate the office Navaratri celebration.",
        "Modelled and optimised 3D assets in Blender for standalone VR headsets.",
      ],
      technologies: [
        "Unity",
        "Virtual Reality (VR)",
        "Extended Reality (XR)",
        "Computer Vision",
        "Blender",
      ],
    },
    {
      position: "Artificial Intelligence Researcher (Internship)",
      company: "iGradAI Labs Private Ltd.",
      employmentType: "Internship",
      period: "Sep 2025 – Nov 2025 · 3 mos",
      location: "Erode, Tamil Nadu, India · Hybrid",
      description:
        "Completed an R&D internship in computer vision and deep learning, working extensively with YOLO models to build automated sports video analysis and highlight generation pipelines.",
      responsibilities: [
        "Worked extensively with YOLO models and pose estimation for automated sports footage analysis and umpire signal detection.",
        "Developed an end-to-end cricket highlights generator system applying deep learning for video clipping and event detection.",
        "Contributed to dataset annotation, model evaluation, and automation workflows in an Agile team.",
      ],
      technologies: [
        "Computer Vision",
        "CNN",
        "Annotation",
        "Machine Learning",
        "Deep Learning",
      ],
    },
    {
      position: "Bachelor of Computer Science and Business Systems",
      company: "K.S.Rangasamy College of Technology",
      period: "Sep 2023 – Jul 2027",
      location: "Tiruchengode, Tamil Nadu · CGPA: 9.0",
      description:
        "Studying core computer science alongside artificial intelligence and immersive technology. Coursework spans data structures, algorithms, operating systems, databases, computer networks, and machine learning alongside internships in AI research and XR development.",
      responsibilities: [
        "Maintained a 9.0 CGPA while shipping production-oriented XR, CV, and NLP systems.",
        "Google Student Ambassador 2026 (Team Gemini) and active contributor at the college TRAIT Centre.",
        "Conducted hands-on workshops on AI for Game Development in Unity 3D at Dakshaa T26 and student outreach sessions.",
      ],
      technologies: [
        "Python",
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        "Data Structures",
      ],
    },
    {
      position: "Higher Secondary Education (12th Grade)",
      company: "Bharathi Matric Higher Secondary School",
      period: "2022 – 2023",
      location: "Tamil Nadu",
      description:
        "Focused on core mathematics and science subjects, securing 81.2% in the higher secondary board examinations.",
      responsibilities: [],
      technologies: [],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      id: 1,
      title: "VMARCH: VR Casualty Care Trainer",
      category: "VR / XR Training",
      filterGroup: "XR & Unity",
      period: "Nov 2026 – Present",
      association: "IITM Pravartak Technologies Foundation",
      technologies: "Unity, C#, XR Interaction Toolkit, Blender, VR",
      image: "/images/covers/vmarch.svg",
      description:
        "A VR trainer for treating battlefield casualties using the MARCH protocol. Trainees perform each intervention in VR and log it on an in-headset casualty card, featuring separate First Responder and Medical Officer modes, an instructor avatar demonstration, guided tutorials, and English/Hindi support.",
    },
    {
      id: 2,
      title: "VR Knee Surgery",
      category: "VR / Medical Simulation",
      filterGroup: "XR & Unity",
      period: "Jul 2026 – Present",
      association: "IITM Pravartak Technologies Foundation",
      technologies: "Unity, C#, XR Interaction Toolkit, Blender, VR",
      image: "/images/covers/knee-surgery.svg",
      description:
        "A VR training simulator for knee assessment and surgery set in a virtual operating theatre. Measures joint angles live during valgus stress tests and range-of-motion checks while guiding trainees through incision marking, retractor placement, and virtual instrument tissue handling.",
    },
    {
      id: 3,
      title: "Aegis XR | Immersive VR Rehabilitation System",
      category: "VR / Healthcare",
      filterGroup: "XR & Unity",
      period: "Jan 2026 – Present",
      technologies: "Unity, Blender, Virtual Reality (VR)",
      image: "/images/covers/aegis.svg",
      description:
        "Developed an immersive VR rehabilitation platform in Unity and Blender enabling patients to perform interactive 3D therapeutic exercises for physical and cognitive recovery, complete with real-time progress tracking and adaptive therapy modules.",
    },
    {
      id: 4,
      title: "Gesture-Controlled Lamp Lighting",
      category: "XR / Computer Vision",
      filterGroup: "XR & Unity",
      period: "Oct 2026",
      association: "IITM Pravartak Technologies Foundation",
      technologies: "Unity, C#, Computer Vision, Blender",
      image: "/images/covers/gesture-lamp.svg",
      description:
        "An interactive controller-free lamp-lighting experience built for IITM Pravartak's Navaratri inauguration on a large display. Webcam hand tracking lets participants light the lamp and offer flowers using natural hand gestures.",
    },
    {
      id: 5,
      title: "Thozhan | Offline AI Voice Assistant — Tanglish NLP",
      category: "AI Voice / NLP",
      filterGroup: "AI & Vision",
      period: "Oct 2025 – Apr 2026",
      association: "K.S.Rangasamy College of Technology",
      technologies: "Python, Whisper, SpeechBrain, Speech Recognition, NLP, Automation",
      image: "/images/covers/thozhan.svg",
      link: "https://github.com/Charanbtech/Thozhan",
      description:
        "Developed a secure, fully offline voice assistant supporting Tamil-English (Tanglish) speech understanding, speaker authentication, and intent-based system automation using OpenAI Whisper, SpeechBrain, and custom NLP pipelines.",
    },
    {
      id: 6,
      title: "IWI — Intelligent Wearable Interfaces",
      category: "AI / Embedded Hardware",
      filterGroup: "Full-Stack & Edge",
      period: "Oct 2025 – Jan 2026",
      technologies: "Python, Arduino IDE, Bluetooth, On-Device ML",
      image: "/images/covers/iwi-glove.svg",
      link: "https://github.com/Charanbtech/IWI-Intelligent-Wearable-Interfaces",
      description:
        "Engineered a wearable smart gesture-to-speech glove that converts hand gestures into real-time text and speech using an on-device ML pipeline and Bluetooth transmission, enabling offline communication for deaf and mute users with emergency SOS controls.",
    },
    {
      id: 7,
      title: "Temporal Gesture Intelligence Engine",
      category: "AI / Computer Vision",
      filterGroup: "AI & Vision",
      period: "Oct 2025 – Nov 2025",
      technologies: "Python, MediaPipe, Bi-GRU, Deep Learning, Data Pipelines",
      image: "/images/covers/temporal-gesture.svg",
      description:
        "Built a bidirectional sign language framework supporting video-to-text and text-to-gesture interaction via MediaPipe keypoint extraction, Bi-GRU temporal modeling, and embedding-based retrieval for real-time accessibility.",
    },
    {
      id: 8,
      title: "PriceHawk | AI Deal Tracker & Forecasting",
      category: "Full-Stack AI",
      filterGroup: "Full-Stack & Edge",
      period: "Oct 2024 – Feb 2025",
      technologies: "React, Flask, MongoDB, Docker, Sentence Transformers, Prophet",
      image: "/images/covers/pricehawk.svg",
      link: "https://github.com/Charanbtech/PriceHawk",
      description:
        "Built a full-stack AI e-commerce price comparison platform across Amazon, Flipkart, and more, combining Sentence Transformers for semantic product matching, Prophet time-series forecasting for price prediction, and containerized deployment with Docker.",
    },
    {
      id: 9,
      title: "Telugu NLP Data Augmentation",
      category: "AI / Low-Resource NLP",
      filterGroup: "AI & Vision",
      period: "Nov 2023 – Apr 2024",
      technologies: "Python, BERT, Universal Dependencies, Deep Learning",
      image: "/images/covers/telugu-nlp.svg",
      description:
        "Designed a Telugu data augmentation pipeline for balanced NER and POS annotations under Universal Dependencies standards, generating 20K+ training samples and fine-tuning a multilingual BERT model to 91.9% POS and 89% NER accuracy.",
    },
    {
      id: 10,
      title: "NavRakshak AI | Smart Tourist Safety System",
      category: "Full-Stack AI",
      filterGroup: "Full-Stack & Edge",
      technologies: "Python, Blockchain, GPS/NavIC, Geo-Fencing, AI Anomaly Detection, React, Firebase",
      image: "/images/covers/navrakshak.svg",
      description:
        "AI-powered tourist safety platform for remote regions featuring real-time GPS/NavIC tracking, AI anomaly detection for distress patterns, geo-fencing alerts, SOS emergency module, and blockchain-based digital ID.",
    },
  ] satisfies ProjectItem[],
  contact: {
    email: "charanbsd25@gmail.com",
    github: "https://github.com/Charanbtech",
    linkedin: "https://www.linkedin.com/in/charanbsd25/",
    instagram: "https://www.instagram.com/_._charan_._01?utm_source=qr&igsh=MW43bzRld2Jib3Z2ag==",
    website: "https://charan-b-portfolio.vercel.app/",
  },
  skills: {
    xrUnity: {
      title: "UNITY & XR",
      description: "VR/MR Training Simulators & 3D Asset Craft",
      details:
        "Building interactive virtual and mixed reality training applications in Unity and C#, complete with custom-modeled and optimized 3D assets in Blender for standalone VR headsets.",
      tools: [
        "Unity",
        "C#",
        "XR Interaction Toolkit",
        "Virtual Reality (VR)",
        "Extended Reality (XR)",
        "Blender",
      ],
    },
    aiVision: {
      title: "AI & VISION",
      description: "Computer Vision, Deep Learning & NLP",
      details:
        "Developing real-time perception pipelines from webcam hand tracking and YOLO sports analytics to offline Tanglish speech assistants and low-resource BERT models.",
      tools: [
        "Computer Vision",
        "Deep Learning",
        "Machine Learning",
        "Python",
        "CNN / YOLO",
        "NLP",
        "Speech Recognition",
      ],
    },
    fullStackEdge: {
      title: "FULL-STACK & EDGE",
      description: "Web Platforms, Containers & Embedded AI",
      details:
        "Shipping full-stack AI applications and offline hardware interfaces bridging React, Flask, Docker, and data pipelines with Arduino and Bluetooth wearables.",
      tools: [
        "Full-Stack Development",
        "React",
        "Docker",
        "Data Pipelines",
        "Arduino IDE",
        "Bluetooth",
        "Automation",
      ],
    },
  },
  highlights: [
    {
      id: 1,
      title: "Google Student Ambassador 2026",
      organization: "Google · Team Gemini",
      period: "2026",
      badge: "Leadership",
      description:
        "Selected as a Google Student Ambassador (GID: 8247), hosting interactive Gemini Product Trial Sessions and sharing technical AI workflow demonstrations with students.",
    },
    {
      id: 2,
      title: "Annual Day Stage Honor — TRAIT Centre",
      organization: "K.S.Rangasamy College of Technology",
      period: "Mar 2026",
      badge: "Recognition",
      description:
        "Honored on stage during KSRCT Annual Day celebrations for contributions to the TRAIT Centre initiative, presenting applied AI & XR prototypes to leadership and industry mentors.",
    },
    {
      id: 3,
      title: "AI for Game Development Workshop Speaker",
      organization: "Dakshaa T26 & KSRCT Outreach",
      period: "2026",
      badge: "Speaker",
      description:
        "Conducted hands-on Unity Engine workshops on AI NPC behavior and decision-making systems at Dakshaa T26 National Techno Cultural Fest and KSRCT student sessions.",
    },
    {
      id: 4,
      title: "Anna University Cricket Tournament Web App",
      organization: "TRAIT Centre · Anna University Chennai",
      period: "2026",
      badge: "Production Launch",
      description:
        "Built and launched an official web application with the TRAIT Centre team for the South Zone Inter-University Women’s Cricket Tournament.",
    },
  ] satisfies HighlightItem[],
  certificates: [
    {
      id: 1,
      title: "Google Android Developer",
      issuer: "Google",
      date: "2024",
      description:
        "Professional certification demonstrating expertise in Android app development, Kotlin, and modern mobile architectures.",
      link: "https://drive.google.com/drive/folders/1AfjFLzB-VtLS_or7bxlfxYK80egEW9eV?usp=sharing",
    },
    {
      id: 2,
      title: "Google IT Automation with Python",
      issuer: "Google",
      date: "2024",
      description:
        "Professional Certificate covering Python, Git, and IT automation, demonstrating proficiency in scripting and modern engineering workflows.",
      link: "https://drive.google.com/drive/folders/1AfjFLzB-VtLS_or7bxlfxYK80egEW9eV?usp=sharing",
    },
    {
      id: 3,
      title: "Core Java Certification",
      issuer: "Technical Training",
      date: "2024",
      description:
        "Demonstrated proficiency in Core Java programming concepts, object-oriented principles, and application development.",
      link: "https://drive.google.com/drive/folders/1AfjFLzB-VtLS_or7bxlfxYK80egEW9eV?usp=sharing",
    },
    {
      id: 4,
      title: "EduSkills Foundation Certification",
      issuer: "EduSkills Foundation",
      date: "2024",
      description:
        "Completed rigorous technical training and certification through EduSkills Foundation across modern software domains.",
      link: "https://drive.google.com/drive/folders/1AfjFLzB-VtLS_or7bxlfxYK80egEW9eV?usp=sharing",
    },
    {
      id: 5,
      title: "PSG College of Technology Certification",
      issuer: "PSG Tech",
      date: "2024",
      description:
        "Recognized for technical excellence, participation in advanced workshops, and skill-building symposiums.",
      link: "https://drive.google.com/drive/folders/1AfjFLzB-VtLS_or7bxlfxYK80egEW9eV?usp=sharing",
    },
    {
      id: 6,
      title: "Kumaraguru College of Technology (KCT)",
      issuer: "KCT",
      date: "2023",
      description:
        "Certificate of achievement and participation in Hackathons, demonstrating practical engineering application.",
      link: "https://drive.google.com/drive/folders/1AfjFLzB-VtLS_or7bxlfxYK80egEW9eV?usp=sharing",
    },
    {
      id: 7,
      title: "Kongu Engineering College (KEC)",
      issuer: "KEC",
      date: "2023",
      description:
        "Certificate demonstrating active technical involvement, competitive programming, and skill execution.",
      link: "https://drive.google.com/drive/folders/1AfjFLzB-VtLS_or7bxlfxYK80egEW9eV?usp=sharing",
    },
  ],
};
