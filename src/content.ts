export const content = {
  personal: {
    name: "Suraj Kumar",
    role: "Full Stack Developer",
    email: "surajkumar2468369@gmail.com",
    phone: "+91 88104 13005",
    location: "Bengaluru, India",
    linkedin: "https://linkedin.com/in/suraj-kumar-kanth-552183197/",
    github: "https://github.com/surajkumar2468369",
    cvLink: "/Suraj_Kumar_Resume.pdf"
  },
  navbar: {
    links: [
      { name: 'Home', href: '#home' },
      { name: 'Skills', href: '#skills' },
      { name: 'Experience', href: '#experience' },
      { name: 'Projects', href: '#projects' },
      { name: 'Education', href: '#education' },
      { name: 'Contact', href: '#contact' },
    ]
  },
  hero: {
    tagline: "Full Stack Developer | React, TypeScript, .NET Core, Azure, AI",
    title: "Suraj Kumar",
    description: "Software engineer with 5 years of experience building web applications with React and TypeScript, backed by ASP.NET Core, Node.js, Python, and Azure. Shipped 30+ single page applications, real-time chat and calling features, and multi-tenant cloud platforms. Now adding AI features to .NET APIs and supporting Microsoft AI Business Solutions partner workshops."
  },
  skills: {
    title: "Technical Stack & Capabilities",
    subtitle: "5 years of hands-on experience across full stack development, Azure, and AI",
    groups: [
      {
        title: 'AI & LLM Integration',
        skills: [
          'LLM API Integration (Ollama)',
          'Prompt Writing',
          'Text Summarization',
          'Embeddings',
          'Copilot Studio Agents'
        ]
      },
      {
        title: 'Languages & Core Tech',
        skills: [
          'TypeScript',
          'JavaScript',
          'C#',
          'Python',
          'SQL'
        ]
      },
      {
        title: 'Frontend & UI Architecture',
        skills: [
          'React.js',
          'Next.js',
          'Redux',
          'Zustand',
          'Three.js (3D Rendering)',
          'GSAP Animations',
          'Tailwind CSS',
          'Material UI',
          'Server-Side Rendering (SSR)'
        ]
      },
      {
        title: 'Backend & Real-Time Communications',
        skills: [
          'ASP.NET Core Web API',
          'Entity Framework Core',
          'Node.js',
          'Express.js',
          'REST APIs',
          'Socket.io & WebSockets',
          'Secure WebSocket (WSS) Calling',
          'Jitsi',
          'Rocket.Chat'
        ]
      },
      {
        title: 'Cloud, DevOps & Automation',
        skills: [
          'Microsoft Azure',
          'Azure CycleCloud',
          'Kubernetes (AKS)',
          'Docker',
          'Azure DevOps',
          'CI/CD',
          'Application Insights',
          'Git'
        ]
      },
      {
        title: 'Databases & Storage',
        skills: [
          'SQL Server',
          'SQLite',
          'MySQL',
          'MongoDB',
          'Firebase'
        ]
      },
      {
        title: 'Microsoft Business Applications',
        skills: [
          'Power Automate',
          'Dataverse',
          'Power Apps',
          'Dynamics 365 Business Central',
          'Dynamics 365 Field Service'
        ]
      },
      {
        title: 'Architecture & Methodologies',
        skills: [
          'Dependency Injection',
          'Service Layer Design',
          'Code Review',
          'Debugging',
          'Data Structures & Algorithms',
          'Agile'
        ]
      }
    ]
  },
  experience: {
    title: "Experience",
    subtitle: "Building web applications, real-time experiences, and Azure platforms since 2021.",
    items: [
      {
        period: 'FEB 2024 — PRESENT',
        role: 'Software Engineer',
        company: 'Terawe Technologies Pvt. Ltd., Bengaluru',
        description: 'Full stack development for Azure management platforms, on-demand computing, and Microsoft AI Business Solutions partner workshops.',
        bullets: [
          'Built React screens and .NET Core APIs for Manage X, a multi-tenant Azure management platform covering user identity, policies, and approval steps. Also worked on its Babson College and ManageX.academy versions.',
          'Built a scheduler for genome sequencing jobs on Azure CycleCloud that starts computing clusters when a job arrives and shuts them down when the job ends.',
          'Moved releases to container-based CI/CD pipelines on Azure DevOps with step-by-step rollouts and no downtime. Review pull requests for the team.',
          'Built the company website with React and GSAP, and connected Azure Power Apps to C# server code.',
          'Support Microsoft AI Business Solutions partner workshops using Copilot Studio, Power Automate, Dataverse, Business Central, and Field Service. Check demo setups before sessions, reset them afterward, and troubleshoot problems during workshops.'
        ],
        tech: 'React.js, .NET Core, C#, GSAP, Azure CycleCloud, Azure DevOps, Power Apps, Copilot Studio, Power Automate, Dataverse, Business Central, Field Service'
      },
      {
        period: 'MAR 2023 — FEB 2024',
        role: 'Software Engineer (Full Stack)',
        company: 'Seekware, Noida',
        description: 'Delivered single page applications and a real-time sports community platform.',
        bullets: [
          'Shipped more than 30 single page applications with React, Next.js, and TypeScript. Fixed server-side rendering and hydration problems so pages loaded faster.',
          'Built Athletic Estate, a sports community website, with React and Node.js in TypeScript. Added group chat with Rocket.Chat and voice and video calls with Jitsi.'
        ],
        tech: 'React.js, Next.js, TypeScript, Node.js, Rocket.Chat, Jitsi, Server-Side Rendering'
      },
      {
        period: 'AUG 2021 — MAR 2023',
        role: 'Full Stack Developer',
        company: 'Tycho Technologies, Noida',
        description: 'Modernized web applications, built reusable backend services, and managed AKS deployments.',
        bullets: [
          'Moved an old jQuery frontend to React and made large data screens faster with list virtualization and memoization.',
          'Ran rolling and blue-green deployments on AKS so services stayed online during releases.',
          'Added Rocket.Chat messaging and secure WebSocket (WSS) voice calling to the Sharemeister marketplace.',
          'Built a reusable Node.js and Express starter framework in TypeScript for new backend services, and a Python web scraper that collects data from websites.'
        ],
        tech: 'React.js, jQuery, Node.js, Express.js, TypeScript, Python, Rocket.Chat, WebSocket (WSS), Azure Kubernetes Service (AKS)'
      }
    ]
  },
  projects: {
    title: "Key Projects",
    items: [
      {
        title: 'DocAssistant API',
        description: 'Personal project (2026): a document API with small controllers, an interface-based service layer, and dependency injection so the AI provider can be changed through settings. Includes input validation, PATCH updates, transactional bulk inserts, and document summaries using a local LLM. Semantic search (RAG) is the next step.',
        category: 'AI',
        tags: ['C#', 'ASP.NET Core (.NET 10)', 'EF Core', 'SQLite', 'Ollama', 'Swagger']
      },
      {
        title: 'Manage X Control Plane',
        description: 'A multi-tenant Azure management console with container rollouts, policy assignment, and monitoring. Built with tenant isolation so one customer cannot affect another.',
        category: 'Cloud',
        tags: ['React', 'Redux', 'C#', 'MongoDB', 'Application Insights']
      },
      {
        title: 'Scanamaze',
        description: 'A 3D scanning web application that builds a 3D model from photos or video, with content managed through a headless CMS.',
        category: 'Graphics',
        tags: ['React', 'Three.js', 'Storyblok']
      },
      {
        title: 'Copilot Sentinel Security Automation',
        description: 'Helped build an automated flow that collects user, device, and sign-in history into one summary for the security team.',
        category: 'Security',
        tags: ['Microsoft Sentinel', 'Logic Apps', 'Graph API', 'Teams']
      },
      {
        title: 'Hyperledger Seth & Community',
        description: 'Improved the open-source Hyperledger Seth project and helped new contributors resolve technical problems on the community Rocket.Chat.',
        category: 'Open Source',
        tags: ['Hyperledger Seth', 'Rocket.Chat', 'Community Support']
      },
      {
        title: 'Athletic Estate',
        description: 'A sports community website built with React and Node.js in TypeScript, featuring group chat through Rocket.Chat and voice and video calls through Jitsi.',
        category: 'Real-time',
        tags: ['React', 'Node.js', 'TypeScript', 'Rocket.Chat', 'Jitsi']
      }
    ]
  },
  education: {
    title: "Education",
    degree: "B.Voc., Software Development",
    university: "Guru Gobind Singh Indraprastha University",
    period: "2018 — 2021",
    location: "Delhi"
  },
  contact: {
    title: "Let's build something together",
    description: "Let's connect about full stack development, React and .NET applications, Azure platforms, and practical AI integrations."
  },
  footer: {
    copyright: `© ${new Date().getFullYear()} Suraj Kumar. Built with Kinetic Precision.`
  }
};
