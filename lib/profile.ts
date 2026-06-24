import {
  Braces,
  Code2,
  Component,
  Cpu,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  PanelsTopLeft,
  Phone,
  Rocket,
  Sparkles,
  TerminalSquare,
} from "lucide-react";

export const profile = {
  name: "Ali Bakhshandeh Ardestani",
  role: "Front-End Engineer",
  location: "Tehran, Iran",
  email: "alibakhshandehardestani@gmail.com",
  phone: "+989364870704",
  headline:
    "Building high-quality user interfaces, scalable React applications, and fast product experiences with a strong focus on performance, maintainability, and detail.",
  availability:
    "Interested in product development, solving front-end architecture challenges, and turning complex requirements into clean interactive experiences.",
  profileImage: {
    src: "/images/profile-red.png",
    alt: "Ali Bakhshandeh Ardestani red-lit portrait",
  },
  profileTitle: "Sr. Front-end Engineer",
  summary:
    "Front-end Engineer with 7+ years of experience building scalable React and Next.js products. Skilled in creating clean user interfaces, improving performance with Lighthouse and Web Vitals, and developing reusable systems that help teams ship faster. Experienced in turning complex product requirements into simple, reliable, and maintainable web experiences.",
  stats: [
    { value: "7+", label: "Years front-end experience" },
    { value: "70%+", label: "Performance improvement delivered" },
    { value: "Core", label: "React, Next.js, TypeScript" },
  ],
  links: [
    { label: "Email", href: "mailto:alibakhshandehardestani@gmail.com", icon: Mail },
    { label: "Phone", href: "tel:+989364870704", icon: Phone },
    { label: "GitHub", href: "https://github.com/", icon: Github },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ali-bakhshandeh-ardestani/",
      icon: Linkedin,
    },
  ],
  nav: [
    { label: "Profile", href: "#profile" },
    { label: "Capabilities", href: "#capabilities" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Case Studies", href: "#case-studies" },
    { label: "Recommendations", href: "#recommendations" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "#contact" },
  ],
  skills: [
    {
      label: "React architecture",
      description: "Scalable React, Redux, Zustand, React Query, and reusable component systems.",
      icon: Component,
    },
    {
      label: "Next.js and PWA",
      description: "Offline-ready product experiences with service workers and installable app flows.",
      icon: PanelsTopLeft,
    },
    {
      label: "TypeScript systems",
      description: "Type-safe rewrites, configuration-driven UI, form builders, and dashboard modules.",
      icon: Braces,
    },
    {
      label: "MUI and Tailwind UI",
      description: "Clean interfaces built with Material-UI, Tailwind, Styled Components, and SCSS.",
      icon: Sparkles,
    },
    {
      label: "Web Vitals performance",
      description: "Lighthouse and Web Vitals optimization with caching, code splitting, and API tuning.",
      icon: Cpu,
    },
    {
      label: "Real-time and tooling",
      description: "SignalR, WebSocket, Dockerized frontends, Git workflows, Agile, Jira, and release support.",
      icon: TerminalSquare,
    },
    {
      label: "Backend familiarity",
      description: "Hands-on familiarity with Node.js, Express.js, NestJS, MongoDB, and MySQL.",
      icon: Database,
    },
  ],
  stack: [
    "HTML",
    "CSS",
    "SCSS",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Redux",
    "Zustand",
    "React Query",
    "Tailwind",
    "MUI",
    "Styled Components",
    "PWA",
    "WebSocket",
    "SignalR",
    "Keycloak",
    "BFF",
    "SSR Pages",
    "Design System",
    "NPM Package",
    "Custom Charts",
    "Gamification",
    "jQuery",
    "Leaflet",
    "Git",
    "Docker",
    "Node.js",
    "Express.js",
    "NestJS",
    "MongoDB",
    "MySQL",
  ],
  experience: [
    {
      period: "2024 - Present",
      title: "Senior Front End Engineer",
      company: "Bitex (Pooleno)",
      detail:
        "Refactored the core product from React to Next.js, built custom charts, created a back-office dashboard, delivered World Cup campaign gamification, developed a design system and npm package, and connected the front end to Keycloak authentication using NextAuth and a Backend-for-Frontend architecture.",
    },
    {
      period: "2023 - 2024",
      title: "Senior Front End Engineer",
      company: "Tapsi Doctor",
      detail:
        "Built a real-time one-to-one chat experience with SignalR and WebSocket on a scalable low-latency architecture. Improved Lighthouse and Web Vitals by more than 70% with CLS near 0.00001, LCP around 650ms, and FCP around 91ms. Dockerized front-end apps for staging and production, implemented Service Worker caching strategies, resolved a Local File Inclusion security vulnerability, and designed the structure for an internal dashboard system.",
    },
    {
      period: "2022 - 2023",
      title: "Senior Front End Engineer",
      company: "PodroCo",
      detail:
        "Improved the social e-commerce platform with advanced caching strategies, code splitting, optimized API calls, and efficient data fetching. The work reduced page load times by around 40%, increased user engagement by around 25%, and helped decrease server response times by around 50%.",
    },
    {
      period: "2021 - 2022",
      title: "Front End Team Lead",
      company: "Yarhis",
      detail:
        "Led front-end architecture for a healthcare PWA with Material-UI, offline functionality, service worker integration, and installation prompts. Built configuration-driven data components that reduced repeated JSX, rewrote jQuery-based healthcare requirements in TypeScript for stronger maintainability, and created NestJS infrastructure for managing vendor requests.",
    },
    {
      period: "2020 - 2021",
      title: "Front End Developer",
      company: "Ariana Labs",
      detail:
        "Architected scalable web applications with JavaScript, React, Redux, Webpack, MUI, and Styled-Components. Implemented a custom object-driven form builder for forms across tabs and data entries, improving bug management and development efficiency, and built Leaflet map experiences for finding nearby healthcare centers.",
    },
    {
      period: "2017 - 2020",
      title: "Front End Developer",
      company: "ISP (Idea System Processor)",
      detail:
        "Developed interfaces and web applications with the Yii2 Twig template engine, JavaScript, Bootstrap, and jQuery. Built CSS animation-driven pages to improve interaction quality and make application screens more user-friendly.",
    },
  ],
  projects: [
    {
      title: "Zarline",
      tag: "Gold trading / PWA / B2B dashboard",
      detail:
        "Contributed to an online gold trading platform with real-time price interfaces, order management, core infrastructure refactoring, PWA implementation, and a B2B dashboard for store and sales management.",
      icon: PanelsTopLeft,
    },
    {
      title: "Fundit",
      tag: "Investment platform / Forms / Tables",
      detail:
        "Built dynamic table generation and a JSON-based form builder for an investment platform that evaluates stores for funding opportunities through financial data and AI-assisted analysis.",
      icon: Component,
    },
    {
      title: "Healthcare Platform Systems",
      tag: "React / PWA / Service workers",
      detail:
        "Built healthcare management interfaces, offline-capable PWA foundations, reusable dashboard structures, and real-time communication features for service workflows.",
      icon: Rocket,
    },
  ],
  recommendations: [
    {
      quote:
        "I highly recommend Ali Bakhshandeh Ardestani as a skilled and versatile software developer. He has extensive experience as a front-end developer, specializing in JavaScript, TypeScript, and React. Additionally, he has acceptable backend skills, particularly with the NestJS framework, and is very interested in DevOps. I have assigned some projects to him due to his skills and interests.\n\nI have worked closely with Ali on several projects, and he consistently demonstrates a strong work ethic, attention to detail, and ability to tackle complex challenges. His expertise in front-end development has been invaluable in creating visually appealing and user-friendly interfaces for front-end frameworks. Moreover, his backend skills have allowed him to develop robust, scalable, and outstanding applications on the front end.\n\nAli's adaptability and willingness to learn new frameworks and technologies set him apart. He is always eager to expand his knowledge and take on new challenges, which has made him an asset to any team.\n\nI have no hesitation in recommending Ali for any front-end or back-end development role. His skills, dedication, and positive attitude make him an excellent choice for any organization looking to build high-quality software applications.",
      name: "Mahdi Tavakoli",
      role: "Director at Tamam Moj",
      relation: "July 6, 2024, managed Ali directly",
    },
    {
      quote:
        "I know Ali as a hard working and very serious team player. Ali is a great developer, and certainly can get my full recommendation.",
      name: "Mohammad Javad Ramezanpour",
      role: "Software Engineer | AI Engineer | Designing Intelligent Systems with Python, Django, FastAPI & Cloud",
      relation: "February 8, 2023, worked with Ali but on different teams",
    },
    {
      quote:
        "The best and kindest cooperation I have ever had. He tries to solve other people's problems without any reason He is always trying and improving himself day by day",
      name: "Saman Amiri",
      role: "Talent Acquisition Specialist @ Behpardaz Jahan | Computer Systems Architecture",
      relation: "February 7, 2023, worked with Ali on the same team",
    },
    {
      quote:
        "Ali is a smart and talented developer with the ability to do whatever he wants.\n\nHe never starts a task before thinking about different solutions and always chooses the best way to solve an issue and does not stop until the problem is resolved.\n\nIt was a pleasure working beside him.",
      name: "Alireza Fereydooni",
      role: "Senior Frontend Engineer | Full-Stack Developer | Specialized in React & Node | Problem Solver | Curious | Embracing Challenges | Open to Relocation",
      relation: "February 7, 2023, worked with Ali on the same team",
    },
    {
      quote:
        "I have been worked with Ali in Ariana Labs in some project and it was a pleasure to work with him.\n\nHe is a Front-End Developer but you will be amazed when you see his knowledge in other things in development, like Back-End Development, Network and Dev-ops things.\n\nHe is an optimistic person and you can see positive points of anything when you hanging out with him.",
      name: "Mohamadhossein Tahan",
      role: "Software Engineer at TomanPay",
      relation: "February 7, 2023, worked with Ali but on different teams",
    },
    {
      quote:
        "Ali is a pleasure to work with, always supportive and always eager to learn.",
      name: "Mohammad Hosein Bakhshipour",
      role: "Software Engineer",
      relation: "February 7, 2023, worked with Ali but on different teams",
    },
  ],
  principles: [
    "Reusable front-end architecture should reduce repeated JSX and make product changes faster.",
    "Performance work matters most when users can feel the difference.",
    "A strong UI system balances visual quality, maintainability, and clear data flow.",
  ],
  cta: {
    label: "Download resume",
    href: "/AliBakhshandehArdestaniResume.pdf",
    download: "AliBakhshandehArdestaniResume.pdf",
    icon: Download,
  },
  codeSample: [
    { text: "const ali: FrontEndEngineer = {" },
    { text: "  name: 'Ali Bakhshandeh Ardestani'," },
    { text: "  role: 'Sr. Front-end Engineer'," },
    { text: "  location: 'Tehran, Iran'," },
    { text: "  experience: '7+ years'," },
    { text: "  contact: {" },
    {
      text: "    email: 'alibakhshandehardestani@gmail.com',",
      href: "mailto:alibakhshandehardestani@gmail.com",
    },
    {
      text: "    phone: '+98 936 487 0704',",
      href: "tel:+989364870704",
    },
    {
      text: "    linkedin: 'linkedin.com/in/ali-bakhshandeh-ardestani',",
      href: "https://www.linkedin.com/in/ali-bakhshandeh-ardestani/",
      external: true,
    },
    { text: "  }," },
    { text: "  craft: ['interfaces', 'systems', 'performance']," },
    { text: "  stack: ['React', 'Next.js', 'TypeScript', 'Tailwind']," },
    { text: "  backendFamiliar: ['Node.js', 'Express.js', 'NestJS', 'MongoDB', 'MySQL']," },
    { text: "  strengths: ['Design Systems', 'PWA', 'SSR', 'BFF', 'Charts']," },
    { text: "  focus: ['clarity', 'speed', 'maintainability', 'detail']," },
    { text: "};" },
  ],
  gallery: [
    { src: "/images/profile-dark.png", alt: "Portrait in dark clothing" },
    { src: "/images/profile-light.png", alt: "Portrait in white sweater" },
    { src: "/images/profile-red.png", alt: "Red-lit portrait" },
  ],
  caseStudies: [
    {
      title: "Pooleno (bitex)",
      type: "Crypto Exchange",
      summary:
        "Pooleno is a cryptocurrency exchange platform designed to provide a secure, fast, and user-friendly trading experience. The platform enables users to buy, sell, and manage a wide range of digital assets through an intuitive interface and streamlined transaction processes. With support for multiple blockchain networks, integrated wallet services, and reliable customer support, Pooleno simplifies access to the growing crypto ecosystem for both beginners and experienced traders.",
      image: "/images/case-pooleno-home.png",
      tags: ["Next.js", "Tailwind", "Zustand", "Service Worker", "WebSocket", "SSO", "CSR", "SSR", "Docker", "PWA", "Vanilla JS", "jQuery"],
      link: "https://pooleno.ir",
    },
    {
      title: "Pooleno Staking",
      type: "Staking Platform",
      summary:
        "TMN Staking is a digital asset staking platform that enables users to earn passive rewards by locking their assets for a specified period. The platform provides a seamless and transparent staking experience with real-time reward tracking, flexible investment options, and secure asset management. Designed with a user-centric approach, TMN Staking simplifies access to staking opportunities while helping users maximize the potential returns on their digital holdings. Staking solutions typically allow users to participate in network validation and earn rewards based on the amount and duration of their stake.",
      image: "/images/case-pooleno-profit.png",
      tags: ["Next.js", "Tailwind", "Custom Charts", "Service Worker", "SSR", "Docker", "PWA"],
      link: "https://pooleno.ir/app/staking/tmn",
    },
    {
      title: "Tapsi Doctor",
      type: "Healthcare Platform",
      summary:
        "Tapsi Doctor is a digital healthcare platform that connects patients with healthcare professionals through online and in-person medical services. The platform streamlines the healthcare journey by offering appointment scheduling, doctor discovery, consultation management, and access to medical services within a unified experience. Designed to improve accessibility and convenience, Tapsi Doctor helps users receive timely healthcare support while enabling providers to efficiently manage patient interactions.",
      image: "/images/case-tapsi-doctor-mobile.png",
      tags: ["Next.js", "Tailwind", "CSR", "PWA", "Docker", "SignalR", "WebSocket"],
      link: "https://tapsi.doctor",
    },
    {
      title: "Podro Shop",
      type: "E-commerce Builder",
      summary:
        "Podro is an all-in-one e-commerce and online store builder platform that enables businesses to launch, manage, and scale their online sales channels without technical complexity. The platform provides tools for storefront creation, product management, order processing, payment integration, and shipping automation within a unified ecosystem. By combining e-commerce infrastructure with logistics and social commerce capabilities, Podro empowers merchants to streamline operations and grow their digital presence more efficiently.",
      image: "/images/case-yarhis-mobile.png",
      tags: ["Next.js", "Nx.js", "Tailwind", "Monorepos", "Service Worker", "Docker"],
      link: "https://podro.com",
    },
    {
      title: "Yarhis Healthcare Platform",
      type: "Healthcare Operations",
      summary:
        "Yariresan is an integrated health insurance and medical claims management platform designed to connect insurers, healthcare providers, and insured members within a unified digital ecosystem. The platform streamlines treatment authorization, claims processing, expense evaluation, and healthcare service management through automated workflows and real-time data exchange. By digitizing complex insurance operations and providing advanced reporting and monitoring capabilities, Yariresan helps organizations improve efficiency, reduce operational costs, and enhance the overall healthcare experience.",
      image: "/images/case-healthcare-web.png",
      tags: ["Next.js", "React.js", "Tailwind", "Strapi", "NestJS", "jQuery", "Vanilla JS"],
      link: "https://yarhis.ir",
    },
    {
      title: "Zarline",
      type: "Digital Gold Trading",
      summary:
        "Zarline is a digital gold trading platform that enables users to buy, sell, and manage gold investments through a secure and transparent online experience. The platform provides real-time gold pricing, digital asset management, transaction tracking, and seamless trading workflows within a user-friendly environment. By combining financial technology with precious metal investment services, Zarline makes gold ownership more accessible while offering a reliable and efficient way to invest in and manage gold assets digitally.",
      image: "/images/case-zarline-web.png",
      tags: ["Next.js", "Tailwind", "Docker"],
      link: "https://zarline.shop",
    },
  ],
  sourceImage: "/images/profile-red.png",
} as const;

export const IconCode = Code2;
