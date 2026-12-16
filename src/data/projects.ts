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
    name: "Situation Room Election Agent System",
    category: "Workflow / monitoring system",
    status: "Status to confirm",
    summary:
      "A digital coordination and monitoring system concept for election-related field operations and reporting.",
    problem:
      "Distributed field operations can require clearer coordination, structured reporting and visibility into incoming information.",
    solution:
      "A centralized digital workflow concept for organizing agent activity and operational information.",
    technologies: ["Web development", "Data workflows", "Automation"],
    features: [
      "Agent coordination workflow",
      "Structured reporting concept",
      "Centralized operational visibility"
    ],
    featured: false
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