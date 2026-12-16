export type ProjectStatus = "Built" | "In development" | "Concept" | "Status to confirm";

export type Project = {
  slug: string;
  name: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  problem: string;
  solution: string;
  technologies: string[];
  features: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "sparklab-attendance-management",
    name: "SPARKLAB QR Attendance Management",
    category: "Attendance management",
    status: "Status to confirm",
    summary:
      "A Next.js attendance platform for managing people, QR check-ins, sessions, visitor records and reporting.",
    problem:
      "Organizations need a practical way to manage attendance across registered members, visitors and guests.",
    solution:
      "The repository describes an admin-managed attendance workflow with reusable QR check-in, attendance sessions, visitor management and exports.",
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma"],
    features: [
      "QR-based attendance sessions",
      "Registered member and walk-in check-in workflows",
      "Attendance reporting and exports",
      "Administration dashboard"
    ],
    repoUrl: "https://github.com/mustaphaismaeel23/Sparklab",
    featured: true
  },
  {
    slug: "mahuta-token-analytics",
    name: "MAHUTA Token Analytics Platform",
    category: "Solana analytics",
    status: "Status to confirm",
    summary:
      "A token analytics dashboard and API project for tracking the MAHUTA token.",
    problem:
      "Token information and analytics can be difficult to present clearly in one place.",
    solution:
      "The repository describes a responsive analytics dashboard with configurable token settings and REST API integration.",
    technologies: ["Next.js", "React", "PostgreSQL", "Redis", "Solana APIs"],
    features: [
      "Responsive token analytics dashboard",
      "Configurable token settings",
      "REST endpoints for dashboard and analytics data"
    ],
    repoUrl: "https://github.com/mustaphaismaeel23/naseer",
    featured: true
  },
  {
    slug: "electrosolar-manager",
    name: "ElectroSolar Manager",
    category: "Inventory & sales management",
    status: "Built",
    summary:
      "A local inventory and sales management system for products, stock, point-of-sale transactions, customers and reports.",
    problem:
      "Retail operations need a straightforward way to track stock movement, sales, customers and purchasing.",
    solution:
      "A browser-based Flask application using SQLite, with inventory, point-of-sale, customer and reporting workflows.",
    technologies: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript"],
    features: [
      "Product, category and brand management",
      "Stock-in, stock-out and damaged-stock records",
      "Point of sale and sales history",
      "Customer, supplier and report workflows"
    ],
    repoUrl: "https://github.com/mustaphaismaeel23/ELECTRO-SOLAR",
    featured: true
  },
  {
    slug: "azichina-consultancy",
    name: "Azichina Consultancy Services",
    category: "Consultancy website",
    status: "Status to confirm",
    summary:
      "A web project for Azichina Consultancy Services.",
    problem:
      "The public repository does not document the project's goals or implemented features in detail.",
    solution:
      "The repository contains a React and TypeScript application; further project details should be confirmed before describing its functionality.",
    technologies: ["React", "TypeScript", "Vite", "Supabase"],
    features: [
      "React and TypeScript application",
      "Project details to confirm"
    ],
    repoUrl: "https://github.com/mustaphaismaeel23/Azichina-Project",
    featured: true
  },
  {
    slug: "csc-211-coursework",
    name: "CSC-211 Coursework",
    category: "Computer science coursework",
    status: "Status to confirm",
    summary:
      "A public repository for CSC-211 assignments; its README does not yet describe the individual coursework projects.",
    problem:
      "The repository currently provides little context for visitors about the assignment contents.",
    solution:
      "Coursework files are organized in the repository; specific assignment descriptions and technologies need confirmation.",
    technologies: ["HTML"],
    features: [
      "CSC-211 assignment materials",
      "Individual project details to confirm"
    ],
    repoUrl: "https://github.com/mustaphaismaeel23/CSC-211-ASSIGNMENT",
    featured: false
  },
  {
    slug: "solana-new-token-sniper",
    name: "DEX Solana New Token Sniper Bot",
    category: "Solana / trading automation",
    status: "Status to confirm",
    summary:
      "A public repository named for a Solana DEX new-token sniper bot; implementation details are not documented in its README.",
    problem:
      "The repository does not currently explain its intended workflow, safeguards or implementation status.",
    solution:
      "The source repository is available publicly; functionality and readiness should be verified before making further claims.",
    technologies: ["Solana", "DEX"],
    features: [
      "Public source repository",
      "Implementation details to confirm"
    ],
    repoUrl: "https://github.com/mustaphaismaeel23/DEX-Solana-New-Token-Sniper-Bot",
    featured: false
  },
  {
    slug: "inventory-product-management-system",
    name: "Inventory & Product Management System",
    category: "Flask / Jinja web application",
    status: "Built",
    summary:
      "A product and inventory management solution for organizing customers, products and operational reports.",
    problem:
      "Small businesses need a straightforward way to manage products, customers, searches and reporting without complex software.",
    solution:
      "A customized Flask and Jinja application with product and customer templates, search and filtering, report generation and optimized interfaces.",
    technologies: ["Python", "Flask", "Jinja", "HTML", "CSS", "JavaScript"],
    features: [
      "Product and customer management",
      "Search and filtering",
      "Report generation",
      "Responsive template customization"
    ],
    featured: true
  },
  {
    slug: "cybersecurity-awareness-training",
    name: "Cybersecurity Awareness Training",
    category: "Education / cybersecurity",
    status: "Built",
    summary:
      "A beginner-friendly cybersecurity awareness program covering safe internet practices and digital responsibility.",
    problem:
      "Students need accessible explanations of cybersecurity risks and practical ways to stay safe online.",
    solution:
      "Prepared beginner-friendly materials and delivered an interactive introduction to cybersecurity concepts and responsible technology use.",
    technologies: ["Cybersecurity fundamentals", "Training", "Presentation"],
    features: [
      "Safe internet practices",
      "Digital responsibility",
      "Beginner cybersecurity concepts",
      "Interactive student learning"
    ],
    featured: true
  },
  {
    slug: "gaddafi-smart-store",
    name: "GADDAFI SMART STORE LTD",
    category: "E-commerce platform",
    status: "Built",
    summary:
      "An online supermarket experience designed to help customers browse products, place orders and follow the delivery process.",
    problem:
      "Traditional provision-store shopping can make product discovery, order placement and delivery coordination difficult to manage digitally.",
    solution:
      "A modern e-commerce platform with product discovery, customer accounts, cart and checkout workflows, payment integration and order-management capabilities.",
    technologies: ["Next.js", "React", "Supabase", "Paystack", "Vercel"],
    features: [
      "Product browsing and category-based discovery",
      "Customer authentication and shopping cart",
      "Checkout and payment workflow integration",
      "Order management and delivery workflow"
    ],
    featured: true
  },
  {
    slug: "smart-agricultural-detection",
    name: "Smart Agricultural Detection App",
    category: "Agriculture technology",
    status: "In development",
    summary:
      "A mobile application concept focused on crop disease identification, soil analysis and practical agricultural recommendations.",
    problem:
      "Farmers need accessible ways to identify crop issues and make informed decisions using information available in the field.",
    solution:
      "A mobile-first workflow that uses phone-camera capture and structured analysis features to support crop and soil assessment.",
    technologies: ["React Native", "Expo", "TypeScript", "AI / Computer Vision"],
    features: [
      "Phone-camera crop scanning workflow",
      "Crop disease detection experience",
      "Soil analysis interface",
      "Grain-to-plant recommendation concept"
    ],
    featured: true
  },
  {
    slug: "solana-automated-trading-bot",
    name: "Solana Automated Trading Bot",
    category: "Python / Blockchain",
    status: "In development",
    summary:
      "A safety-first automated trading system concept with token discovery, strategy evaluation and risk controls.",
    problem:
      "On-chain token research and trade execution can involve fragmented information and operational risks.",
    solution:
      "A modular system planned around token discovery, configurable strategies, risk management and paper trading before any live execution.",
    technologies: ["Python", "Solana", "APIs", "Trading automation"],
    features: [
      "New and existing token discovery planning",
      "Strategy and risk-engine architecture",
      "Paper-trading-first workflow",
      "Secure configuration and wallet architecture planning"
    ],
    featured: true
  },
  {
    slug: "situation-room-election-agent-system",
    name: "MNBJYN Kano State Election Results System",
    category: "Election results dashboard",
    status: "Status to confirm",
    summary:
      "A Django election results dashboard with administrator-managed agents, polling-unit assignments, submissions and reviews.",
    problem:
      "Election operations need a structured way to coordinate agents, polling units and incoming results for review.",
    solution:
      "The repository describes a Django web application with an election operations dashboard, agent workflows and a public Situation Room.",
    technologies: ["Python", "Django", "SQLite", "PostgreSQL", "JavaScript"],
    features: [
      "Agent and polling-unit assignment management",
      "Election result submissions and review workflows",
      "Public results dashboard",
      "Staff-only administration area"
    ],
    repoUrl: "https://github.com/mustaphaismaeel23/MNBJYN",
    featured: true
  },
  {
    slug: "flowpay",
    name: "FlowPay",
    category: "Fintech concept",
    status: "Concept",
    summary:
      "A Nigeria-focused payment platform concept exploring payment-provider integration, transaction handling and payouts.",
    problem:
      "Businesses need clear payment flows that account for local payment providers and operational costs.",
    solution:
      "An MVP concept for integrating payment providers and presenting transaction and payout workflows.",
    technologies: ["Next.js", "Payment APIs", "Fintech"],
    features: [
      "Multi-provider payment integration planning",
      "Transaction workflow design",
      "Payout and fee considerations"
    ],
    featured: false
  },
  {
    slug: "dev-musteey-tech-solution",
    name: "DEV.MUSTEEY TECH SOLUTION",
    category: "Digital services",
    status: "Status to confirm",
    summary:
      "A technology services initiative focused on building digital solutions for businesses and organizations.",
    problem:
      "Many organizations need accessible support to establish or improve their digital presence and workflows.",
    solution:
      "A service-led approach to web development, digital tools and practical technology support.",
    technologies: ["Web development", "Business technology", "Digital solutions"],
    features: [
      "Website and web-application development",
      "Digital transformation support",
      "Technology solutions for organizations"
    ],
    featured: false
  }
];