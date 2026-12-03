export type Project = {
  slug: string
  title: string
  shortTitle: string
  category: string
  description: string
  stack: string[]
  accent: string
  features: string[]
  workflow: string[]
  objective?: string
  liveUrl?: string
  githubUrl?: string
  startDate?: string
  endDate?: string
  duration?: string
  status?: string
  challenges?: string[]
  solutions?: string[]
  results?: string[]
  learnings?: string[]
  workflowImage?: string
  featureDescriptions?: string[]
  featureIcons?: string[]
  problemStatement?: string
  solution?: string
  architecture?: string[]
}

// Manual media source: replace empty strings with local files from /public.
export const portfolioAssets = {
  profilePhoto: "/images/profile.png",
  projectScreenshots: {
    "weather-dashboard": ["/images/weather-dashboard.png"] as string[],
    pixelize: ["/images/pixelize.png"] as string[],
    "chatgpt-clone": ["/images/chatgpt-clone.png"] as string[],
    "financial-assistant": ["/images/financial-assistant.png"] as string[],
    tomato: ["/images/tomato.png"] as string[],
    "mental-wellness": ["/images/mental-wellness.png"] as string[],
    "career-aligner": ["/images/Career-Aligner.png"] as string[],
    techkart: ["/images/TechKart.png"] as string[],
    haritnavinya: ["/images/HaritNavinya.png"] as string[],
    floworbit: ["/images/FlowOrbit.png"] as string[],
  },
};

export const contactInfo = {
  name: "Shrikrishna Ashok Sutar",
  shortName: "Shrikrishna Sutar",
  email: "shrikrishnasutar0703@gmail.com",
  phone: "+91 9921939559",
  phoneLink: "tel:+919921939559",
  location: "Solapur, Maharashtra, India",
  github: "https://github.com/Skrishna0703",
  githubUsername: "Skrishna0703",
  linkedin: "https://www.linkedin.com/in/shrikrishna-sutar-3b601524b/",
  linkedinName: "Shrikrishna Sutar",
};

export const projects: Project[] = [
{
  slug: "weather-dashboard",
  title: "Weather Dashboard Application",
  shortTitle: "Weather Dashboard",
  category: "Frontend · API Integration",

  description:
    "A responsive weather dashboard application that provides weather information and city-based weather searches.",

  stack: [
    "HTML",
    "CSS",
    "JavaScript",
    "OpenWeatherMap API",
  ],

  accent: "weather",

  features: [
    "City-based search",
    "Current weather data",
    "Responsive dashboard",
    "API-driven updates",
  ],

  featureIcons: [
    "search",
    "weather",
    "dashboard",
    "refresh",
  ],

  featureDescriptions: [
    "Search for cities to retrieve location-specific weather information quickly and easily.",

    "Displays current weather conditions and relevant information retrieved from the OpenWeatherMap API.",

    "A responsive dashboard layout designed to provide a consistent experience across desktop, tablet and mobile devices.",

    "Fetches and updates weather information dynamically through API integration.",
  ],

  workflow: [
    "Search for a city",
    "Validate location",
    "Request weather data",
    "Present current conditions",
  ],

  liveUrl:
    "https://weatherapplicationas-neuai-project.netlify.app/",

  githubUrl:
    "https://github.com/Skrishna0703/weather-dashboard",

  startDate: "",
  endDate: "",
  duration: "",
  status: "Completed",

  objective:
    "Make city-based weather information easy to find in a clear, responsive interface.",
},

{
  slug: "pixelize",
  title: "Text to Image Generator (Pixelize)",
  shortTitle: "Pixelize",
  category: "Full Stack · Generative AI",

  description:
    "An AI-powered full-stack text-to-image generation application that transforms written prompts into visual content, with user accounts, credit management and online payment integration.",

  stack: [
    "React.js",
    "CSS",
    "Node.js",
    "Vite.js",
    "Express.js",
    "MongoDB",
    "Razorpay",
  ],

  accent: "pixelize",

  // PROJECT FEATURES

  features: [
    "Prompt-based Image Generation",
    "Credit Management System",
    "User Authentication",
    "Online Payment Integration",
  ],
featureIcons: ["image", "coins", "user-round", "credit-card"],

  featureDescriptions: [
    "Transforms user-written text prompts into AI-generated images, allowing users to convert creative ideas into visual content.",

    "Implements a credit-based workflow to manage image-generation requests and track available user credits.",

    "Provides user account functionality for personalized access to the image-generation application.",

    "Integrates Razorpay to facilitate online payments for purchasing image-generation credits.",
  ],

  // PROJECT WORKFLOW

  workflow: [
    "User enters a descriptive text prompt",
    "Application validates and submits the generation request",
    "Backend processes the request through the AI image-generation service",
    "Credit balance is managed for the generation request",
    "Generated image is returned to the application",
    "User views the generated visual content",
  ],

  workflowImage: "",

  // PROJECT LINKS

  liveUrl: "https://pixelize.onrender.com/",
  githubUrl: "https://github.com/Skrishna0703/Pixelize",

  // DEVELOPMENT TIMELINE

  startDate: "",
  endDate: "",
  duration: "",
  status: "Deployed",

  // CHALLENGES AND SOLUTIONS

  challenges: [
    "Integrating an AI image-generation service with a full-stack web application.",
    "Managing user credits and generation requests.",
    "Integrating online payment functionality into the application.",
  ],

  solutions: [
    "Developed a React frontend and Node.js/Express backend to connect the application with its image-generation service.",
    "Implemented a credit-based workflow to manage image-generation usage.",
    "Integrated Razorpay to support online credit purchases.",
  ],

  // RESULTS

  results: [
    "Developed and deployed a full-stack text-to-image generation application.",
    "Integrated user accounts, credit management and online payment functionality.",
    "Created an end-to-end workflow for submitting text prompts and displaying generated images.",
  ],

  // KEY LEARNINGS

  learnings: [
    "Gained practical experience building full-stack applications using React, Node.js and Express.js.",
    "Improved understanding of AI service integration and asynchronous request handling.",
    "Learned to implement credit-based application workflows and payment integration.",
    "Strengthened experience with MongoDB and full-stack application development.",
  ],

  // PROJECT OBJECTIVE

  objective:
    "Provide an approachable AI-powered platform that converts written ideas into generated visual content while supporting user accounts, credit management and online payments.",
},

{
  slug: "chatgpt-clone",
  title: "ChatGPT Clone",
  shortTitle: "ChatGPT Clone",
  category: "Frontend · Conversational AI",
  description:
    "An interactive conversational AI application inspired by modern AI chat interfaces. It provides a clean chat experience where users can submit prompts, receive AI-generated responses, and maintain conversational context through prompt history.",

  stack: [
    "React.js",
    "CSS",
    "JavaScript",
    "API Integration",
  ],

  accent: "chat",

  features: [
    "Conversational Interface",
    "Prompt History",
    "Responsive Layout",
    "AI-Powered Responses",
  ],

  featureIcons: [
    "message-circle",
    "history",
    "smartphone",
    "bot",
  ],

  featureDescriptions: [
    "Provides an interactive chat interface for users to enter messages and communicate with an AI service.",
    "Keeps track of previous prompts and responses to make conversations easier to follow.",
    "Offers an adaptable interface designed to work across desktop, tablet, and mobile screens.",
    "Connects with an AI API to process user prompts and display generated responses.",
  ],

  workflow: [
    "User opens the conversational interface",
    "Writes a message or question",
    "Application sends the prompt to the AI API",
    "AI service processes the request",
    "Generated response is displayed in the chat",
    "User continues the conversation",
  ],

  workflowImage: "",

  liveUrl: "https://chatgptclonereact.netlify.app/",
  githubUrl: "https://github.com/Skrishna0703/ChatGPT-Clone",

  startDate: "",
  endDate: "",
  duration: "",
  status: "Deployed",

  challenges: [
    "Creating a smooth and interactive conversational interface.",
    "Connecting the React application with an external AI API.",
    "Managing conversation messages and displaying responses clearly.",
    "Maintaining a consistent layout across different screen sizes.",
  ],

  solutions: [
    "Built reusable React components for the chat interface.",
    "Integrated API communication to submit prompts and receive responses.",
    "Managed conversation messages through application state.",
    "Used responsive CSS styling for different screen sizes.",
  ],

  results: [
    "Developed and deployed an interactive ChatGPT-inspired application.",
    "Implemented prompt submission and AI response display.",
    "Created a conversational interface with prompt history.",
    "Delivered a responsive frontend experience.",
  ],

  learnings: [
    "Building interactive applications using React.js.",
    "Working with external APIs and asynchronous JavaScript.",
    "Managing application state and conversation data.",
    "Designing responsive conversational user interfaces.",
  ],

  objective:
    "Explore familiar conversational patterns and API-driven interactions by building an accessible AI chat interface with prompt submission, response handling, and conversation history.",
},

{
  slug: "financial-assistant",
  title: "GenAI-Powered Financial Assistant",
  shortTitle: "Financial Assistant",
  category: "Full Stack · Generative AI",

  description:
    "A generative AI-powered financial assistant that enables users to interact with financial information through natural-language queries and receive AI-generated explanations and guidance through a conversational interface.",

  stack: [
    "React.js",
    "CSS",
    "JavaScript",
    "Node.js",
    "Vite.js",
    "API Integration",
  ],

  accent: "finance",

  features: [
    "Natural Language Queries",
    "Financial Information Support",
    "AI-Generated Responses",
    "Interactive User Interface",
  ],

  featureIcons: [
    "message-square",
    "wallet",
    "chart-no-axes-combined",
    "layout-dashboard",
  ],

  featureDescriptions: [
    "Allows users to ask financial questions using simple natural-language prompts instead of complex financial terminology.",
    "Helps users explore financial topics and access relevant information through an AI-powered assistant.",
    "Processes user queries through an AI service and presents generated explanations in an understandable format.",
    "Provides a focused and user-friendly interface for interacting with the financial assistant.",
  ],

  workflow: [
    "User opens the financial assistant",
    "Enters a finance-related question",
    "Frontend sends the request to the backend",
    "Backend communicates with the AI service",
    "AI processes the question and generates a response",
    "Assistant displays the generated guidance",
  ],

  workflowImage: "",

  liveUrl: "https://financial-assistant07.netlify.app/",
  githubUrl: "https://github.com/Skrishna0703/Financial-Assistant",

  startDate: "",
  endDate: "",
  duration: "",
  status: "Deployed",

  challenges: [
    "Designing an intuitive conversational experience for financial queries.",
    "Integrating frontend and backend communication with an AI service.",
    "Handling natural-language requests and displaying generated responses.",
    "Presenting financial information in a clear and understandable format.",
  ],

  solutions: [
    "Developed a conversational interface using React.js.",
    "Used Node.js to support backend request handling and API communication.",
    "Integrated an AI-powered service to process financial questions.",
    "Organized responses in a clean interface for better readability.",
  ],

  results: [
    "Developed and deployed a generative AI-powered financial assistant.",
    "Implemented natural-language interaction for financial questions.",
    "Connected frontend and backend functionality with AI API integration.",
    "Created an accessible conversational experience for financial information.",
  ],

  learnings: [
    "Building full-stack applications using React.js and Node.js.",
    "Integrating generative AI services through APIs.",
    "Handling asynchronous requests and responses.",
    "Designing conversational interfaces for domain-specific applications.",
  ],

  objective:
    "Make interaction with financial information more intuitive through a conversational interface that uses generative AI to process natural-language questions and provide understandable responses.",
},

{
  slug: "tomato",
  title: "Tomato Food Delivery App",
  shortTitle: "Tomato",
  category: "Full Stack · E-commerce",

  description:
    "A full-stack food delivery application that allows users to explore food items, manage their shopping cart, create accounts, and place orders through an integrated online payment experience.",

  stack: [
    "React.js",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Razorpay",
    "Web3Forms",
    "Netlify",
    "Render",
  ],

  accent: "tomato",

  features: [
    "Food Discovery",
    "Cart Management",
    "User Authentication",
    "Online Payment Integration",
  ],

  featureIcons: [
    "utensils",
    "shopping-cart",
    "shield-check",
    "credit-card",
  ],

  featureDescriptions: [
    "Allows users to explore available food items and browse the menu through an organized food discovery interface.",
    "Enables users to add food items, update quantities, and manage their selected items before checkout.",
    "Provides user authentication functionality to support account access and the food ordering process.",
    "Integrates Razorpay to support online payment during the order checkout process.",
  ],

  workflow: [
    "User visits the food delivery application",
    "Browses available food items",
    "Selects dishes and adds them to the cart",
    "Reviews cart items and order details",
    "Authenticates and proceeds to checkout",
    "Completes payment through Razorpay",
    "Submits the food order",
  ],

  workflowImage: "",

  liveUrl: "https://tomato-fda.netlify.app/",
  githubUrl: "https://github.com/Skrishna0703/Food-Del",

  startDate: "",
  endDate: "",
  duration: "",
  status: "Deployed",

  challenges: [
    "Building a smooth food browsing and ordering experience.",
    "Managing cart items and quantities consistently.",
    "Connecting frontend functionality with backend services and MongoDB.",
    "Integrating online payment functionality into the checkout flow.",
  ],

  solutions: [
    "Developed reusable React components and responsive layouts using Tailwind CSS.",
    "Implemented cart management to handle selected food items and quantities.",
    "Used Node.js, Express.js, and MongoDB for backend operations and data management.",
    "Integrated Razorpay for online payment processing.",
  ],

  results: [
    "Developed and deployed a full-stack food delivery application.",
    "Implemented food discovery and cart management functionality.",
    "Integrated authentication and online payment capabilities.",
    "Created an end-to-end food ordering experience.",
  ],

  learnings: [
    "Building full-stack applications using the MERN stack.",
    "Managing application state and shopping cart functionality.",
    "Working with MongoDB and REST API integration.",
    "Integrating Razorpay payment functionality.",
    "Deploying frontend and backend applications.",
  ],

  objective:
    "Create a complete, convenient food-ordering experience that allows users to discover food, manage their cart, authenticate, and complete orders through online checkout.",
},

{
  slug: "mental-wellness",
  title: "AI Mental Wellness Companion",
  shortTitle: "Mental Wellness",
  category: "Frontend · AI Wellness",

  description:
    "An AI-powered mental wellness companion designed to provide a supportive digital experience through interactive conversations, guided engagement, and a calm, user-friendly interface. The application focuses on making emotional wellness interactions more accessible.",

  stack: [
    "React.js",
    "Tailwind CSS",
    "Framer Motion",
    "JavaScript",
    "Netlify",
  ],

  accent: "wellness",

  features: [
    "Supportive Interaction",
    "Calm Visual Language",
    "Guided Engagement",
    "Responsive Experience",
  ],

  featureIcons: [
    "heart-handshake",
    "palette",
    "compass",
    "smartphone",
  ],

  featureDescriptions: [
    "Provides an interactive environment designed to encourage users to express their thoughts and engage in supportive wellness conversations.",
    "Uses a calm visual design, thoughtful spacing, and a soothing interface to create a comfortable digital experience.",
    "Offers structured interactions that help users navigate wellness check-ins and engage at their own pace.",
    "Provides an adaptable interface that works across desktop, tablet, and mobile devices.",
  ],

  workflow: [
    "User opens the wellness companion",
    "Starts a wellness check-in",
    "Shares their current thoughts or context",
    "Application processes the interaction",
    "Receives a supportive response",
    "Continues the interaction at their own pace",
  ],

  workflowImage: "",

  liveUrl: "https://ai-mental-wellness-companion.netlify.app/",
  githubUrl: "https://github.com/Skrishna0703/AI-Mental-Wellness-Companion",

  startDate: "",
  endDate: "",
  duration: "",
  status: "Deployed",

  challenges: [
    "Creating a comfortable and approachable wellness interface.",
    "Designing interactions that feel simple and supportive.",
    "Maintaining a consistent visual experience across devices.",
    "Adding smooth animations without affecting usability.",
  ],

  solutions: [
    "Built a clean and accessible interface using React.js and Tailwind CSS.",
    "Organized the user experience around guided wellness interactions.",
    "Used Framer Motion to introduce smooth interface transitions.",
    "Applied responsive layouts for different screen sizes.",
  ],

  results: [
    "Developed and deployed an interactive mental wellness companion.",
    "Created a calm interface for guided wellness engagement.",
    "Implemented responsive layouts and animated interactions.",
    "Delivered an accessible digital experience focused on emotional wellness support.",
  ],

  learnings: [
    "Building responsive interfaces using React.js and Tailwind CSS.",
    "Creating interactive user experiences with Framer Motion.",
    "Designing user-centered interfaces for wellness applications.",
    "Structuring frontend components for maintainability.",
    "Improving accessibility and responsive design practices.",
  ],

  objective:
    "Offer an accessible, calm interaction model for emotional wellness support and engagement through a user-friendly digital companion with guided interactions and responsive design.",
},

 {
  slug: "career-aligner",
  title: "Career Aligner: GenAI-Powered Job Application Assistant",
  shortTitle: "Career Aligner",
  category: "AI Tool · Career Technology",

  description:
    "A GenAI-powered job application assistant that helps job seekers evaluate their resumes against job descriptions, identify missing skills, understand application gaps, and generate career-related content. Powered by Google Gemini API, it simplifies resume analysis and job application preparation.",

  stack: [
    "Streamlit",
    "Google Gemini API",
    "Python",
    "PyPDF2",
    "python-docx",
    "ReportLab",
    "Lottie",
    "HTML",
    "CSS",
    "JavaScript",
  ],

  accent: "career",

  features: [
    "Resume & Document Parsing",
    "AI-Powered Resume Analysis",
    "Job Description Matching",
    "Career Guidance & Skill Gap Analysis",
    "AI Cover Letter Generation",
    "Downloadable Reports",
  ],

  featureIcons: [
    "file-search",
    "brain",
    "briefcase-business",
    "target",
    "file-pen-line",
    "file-down",
  ],

  featureDescriptions: [
    "Accepts resume documents in PDF and DOCX formats and extracts their content for further analysis.",
    "Uses Google Gemini API to analyze resume content and provide AI-generated insights about application materials.",
    "Compares resume information with job descriptions to evaluate relevance and highlight areas that may need improvement.",
    "Identifies missing or relevant skills and provides practical suggestions to help job seekers improve their career readiness.",
    "Generates AI-assisted cover letter content tailored to the provided resume and job description.",
    "Creates downloadable reports so users can save and review their resume analysis and career recommendations.",
  ],

  workflow: [
    "User opens the Career Aligner application",
    "Uploads a resume in PDF or DOCX format",
    "Application extracts text using document parsing libraries",
    "User provides a relevant job description",
    "Extracted content is processed using Google Gemini API",
    "AI analyzes resume relevance and identifies skill gaps",
    "Application generates recommendations and cover letter content",
    "User downloads the generated analysis report",
  ],

  workflowImage: "",

  liveUrl: "https://career-aligner.streamlit.app/",
  githubUrl: "https://github.com/Skrishna0703/Career-Aligner",

  startDate: "",
  endDate: "",
  duration: "",
  status: "Deployed",

  challenges: [
    "Extracting readable text from different resume document formats.",
    "Analyzing resumes against job descriptions effectively.",
    "Integrating generative AI into the document analysis workflow.",
    "Presenting AI-generated recommendations in a structured format.",
    "Generating downloadable reports from analysis results.",
  ],

  solutions: [
    "Used PyPDF2 and python-docx for extracting text from PDF and DOCX documents.",
    "Integrated Google Gemini API for AI-powered resume and job description analysis.",
    "Designed a structured analysis workflow to identify relevant skills and application gaps.",
    "Used Streamlit to present analysis results through an interactive interface.",
    "Implemented ReportLab to generate downloadable PDF reports.",
  ],

  results: [
    "Developed and deployed a GenAI-powered job application assistant.",
    "Implemented PDF and DOCX resume parsing.",
    "Integrated AI-assisted resume and job description analysis.",
    "Added missing-skill identification and career recommendations.",
    "Implemented AI-assisted cover letter generation and downloadable reports.",
  ],

  learnings: [
    "Integrating Google Gemini API into Python applications.",
    "Working with PDF and DOCX document processing libraries.",
    "Building interactive AI applications using Streamlit.",
    "Designing resume analysis and job description matching workflows.",
    "Generating downloadable PDF reports using ReportLab.",
    "Developing practical generative AI tools for real-world career applications.",
  ],

  objective:
    "Help job seekers understand and improve their application materials through AI-powered resume analysis, job description matching, missing skill identification, career recommendations, and cover letter generation.",
},
  // {
  //   slug: "techkart",
  //   title: "TechKart Ecommerce Site",
  //   shortTitle: "TechKart",
  //   category: "Full Stack · E-commerce",
  //   description:
  //     "A modern e-commerce application featuring product browsing, shopping experiences and authentication.",
  //   stack: [
  //     "Next.js",
  //     "Tailwind CSS",
  //     "Razorpay",
  //     "React.js",
  //     "MongoDB",
  //     "Clerk",
  //     "Render",
  //     "Vercel",
  //   ],
  //   accent: "techkart",
  //   features: [
  //     "Product browsing",
  //     "Shopping workflow",
  //     "Authentication",
  //     "Payment integration",
  //   ],
  //   workflow: [
  //     "Explore products",
  //     "Review product details",
  //     "Authenticate and add to cart",
  //     "Complete payment",
  //   ],
  //       liveUrl: "https://your-live-project-url.com",
  // githubUrl: "https://github.com/Skrishna0703/TechKart",
  //   objective:
  //     "Build a polished technology shopping experience supported by modern full-stack tools.",
  // },
{
  slug: "haritnavinya",
  title: "HaritNavinya – Smart Agriculture Platform",
  shortTitle: "HaritNavinya",
  category: "AI · Machine Learning · Agriculture",

  description:
    "An integrated AI-powered smart agriculture platform designed to support farmers with intelligent crop recommendations, plant disease detection, weather forecasting, soil health analysis, and real-time agricultural assistance.",

  stack: [
    "React",
    "Python",
    "TensorFlow",
    "Streamlit",
    "OpenCV",
    "Machine Learning",
    "REST API",
  ],

  accent: "agriculture",

  features: [
    "AI-powered Farmer Chatbot",
    "Crop & Fertilizer Recommendation",
    "Plant Disease Detection",
    "Weather & Rainfall Forecasting",
    "Agricultural Disaster Alerts",
    "Agmarknet Mandi Price Forecast",
    "Soil Health & Nutrient Map",
    "Soil Testing Locator",
    "Farmer-Officer Connect",
  ],

  featureIcons: [
    "chatbot",
    "crop",
    "disease",
    "weather",
    "disaster",
    "market",
    "soil",
    "testing",
    "connect",
  ],

  featureDescriptions: [
    "An AI-powered chatbot that assists farmers with farming-related questions and agricultural guidance.",

    "Recommends suitable crops and fertilizers using soil nutrients and environmental conditions.",

    "Detects plant diseases by analyzing uploaded leaf images using deep learning models.",

    "Provides weather updates and rainfall forecasts to support agricultural planning.",

    "Provides alerts about potential agricultural disasters and weather-related risks.",

    "Provides mandi market insights and price forecasts to support better selling decisions.",

    "Analyzes soil-health data and visualizes nutrient information through an interactive map.",

    "Helps farmers locate nearby soil-testing facilities and access soil-testing services.",

    "Connects farmers with agricultural officers to help them seek assistance and communicate their farming-related concerns.",
  ],

  workflow: [
    "Collect agricultural and environmental data",
    "Process input using AI and machine learning models",
    "Generate crop and fertilizer recommendations",
    "Analyze plant images for disease detection",
    "Retrieve weather and market-related insights",
    "Present actionable agricultural information",
  ],

  workflowImage: "/images/projects/haritnavinya-workflow.png",

  liveUrl: "https://haritnavinya-frontend.onrender.com/",
  githubUrl: "https://github.com/Skrishna0703/HaritNavinya",

  startDate: "September 2025",
  endDate: "June 2026",
  duration: "10 months",
  status: "Completed",

  challenges: [
    "Integrating multiple agriculture-related services into one platform.",
    "Building reliable plant disease detection and crop recommendation workflows.",
  ],

  solutions: [
    "Developed a unified platform connecting AI tools, weather information and agricultural services.",
    "Integrated machine learning models and image-processing workflows for agricultural assistance.",
  ],

  results: [
    "Developed an integrated smart agriculture platform with multiple farmer-focused features.",
    "Implemented plant disease detection, crop recommendations, weather forecasts and soil-health analysis.",
  ],

  learnings: [
    "Gained practical experience integrating machine learning models with a React application.",
    "Improved skills in API integration, data processing and full-stack development.",
  ],

  objective:
    "Empower farmers with accessible AI-driven agricultural solutions, improve farming decisions, and support smarter and more sustainable agriculture.",
},
{
  slug: "floworbit",
  title: "FlowOrbit",
  shortTitle: "FlowOrbit",
  category: "Full Stack Development · Workflow Automation",
  description:
    "FlowOrbit is a job discovery and HR outreach automation platform designed to simplify and streamline the job-search process. It combines job opportunity discovery, HR contact management, automated email outreach, and application tracking in one centralized platform.",
  stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "n8n", "Gmail OAuth", "Docker"],
  accent: "floworbit",
  features: [
    "Job opportunity discovery",
    "Flexible HR spreadsheet imports",
    "Duplicate contact and outreach prevention",
    "Personalized Gmail outreach",
    "n8n workflow orchestration",
    "PostgreSQL outreach records",
    "Application tracking dashboard",
    "Configurable job-search preferences",
  ],
  featureIcons: ["search", "file-down", "shield-check", "file-pen-line", "brain", "file-down", "dashboard", "target"],
  featureDescriptions: [
    "Discover opportunities from job platforms and company career pages.",
    "Import HR contacts from spreadsheets, accommodating irregular headers and multiple email addresses.",
    "Avoid duplicate contacts and repeated outreach records.",
    "Prepare personalized HR outreach through Gmail integration using OAuth.",
    "Coordinate the platform's automation flows through n8n.",
    "Store HR contacts and outreach records in PostgreSQL.",
    "Monitor contacts, outreach activity, and application progress from one dashboard.",
    "Set job-search preferences for locations, experience levels, and roles.",
  ],
  workflow: [],
  architecture: [
    "Job platforms and imported HR spreadsheets provide source data.",
    "n8n coordinates the automation workflows.",
    "Backend APIs handle application logic and data processing.",
    "PostgreSQL stores HR contacts and outreach records.",
    "Gmail OAuth supports personalized email outreach.",
    "The React dashboard provides a centralized activity interface.",
  ],
  problemStatement:
    "Coordinating job discovery, HR contacts, personalized outreach, and application progress can make the job-search process difficult to manage in one place.",
  solution:
    "FlowOrbit brings opportunity discovery, spreadsheet-based contact management, Gmail outreach, and application tracking together in a single workflow platform.",
  challenges: [
    "Handling HR spreadsheets with inconsistent headers and multiple email addresses.",
    "Preventing duplicate contacts and repeated outreach across automated workflows.",
  ],
  solutions: [
    "Support spreadsheet imports that accommodate irregular headers and multiple email addresses.",
    "Track contacts and outreach records in PostgreSQL to support duplicate prevention.",
  ],
  results: [
    "Combines job discovery, HR contact management, personalized outreach, and application tracking in one platform.",
  ],
},
]

export type ProjectPeriod = {
  projectSlug: string
  start: string
  end: string | "Present"
}

export const projectPeriods: ProjectPeriod[] = [
  { projectSlug: "weather-dashboard", start: "2024-12", end: "2025-01" },
  { projectSlug: "chatgpt-clone", start: "2025-02", end: "2025-03" },
  { projectSlug: "pixelize", start: "2025-02", end: "2025-03" },
  { projectSlug: "financial-assistant", start: "2025-03", end: "2025-04" },
  { projectSlug: "mental-wellness", start: "2025-05", end: "2025-06" },
  { projectSlug: "career-aligner", start: "2025-06", end: "2025-07" },
  { projectSlug: "tomato", start: "2025-07", end: "2025-09" },
  { projectSlug: "haritnavinya", start: "2025-08", end: "Present" },
]
export const skillGroups = [
  {
    title: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Vite.js",
      "Framer Motion",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Socket.IO",
      "JWT Authentication",
    ],
  },
  { title: "Database", items: ["MongoDB", "PostgreSQL", "Firebase", "Prisma"] },
  {
    title: "AI & Machine Learning",
    items: ["Python", "TensorFlow", "Keras", "PyTorch", "Scikit-learn"],
  },
  {
    title: "Tools & Deployment",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "Vercel",
      "Netlify",
      "Render",
      "MongoDB Atlas",
      "Streamlit",
    ],
  },
]

const itemsFromSkillGroups = (titles: string[]) =>
  skillGroups
    .filter((group) => titles.includes(group.title))
    .flatMap((group) => group.items)

export const skillMarqueeRows = [
  {
    title: "Frontend & Interface Development",
    direction: "left-to-right" as const,
    items: itemsFromSkillGroups(["Frontend"]),
  },
  {
    title: "Backend & Database",
    direction: "right-to-left" as const,
    items: itemsFromSkillGroups(["Backend", "Database"]),
  },
  {
    title: "Programming, AI & Development Tools",
    direction: "left-to-right" as const,
    items: itemsFromSkillGroups(["AI & Machine Learning", "Tools & Deployment"]),
  },
]

export type EducationYear = {
  title: string
  semesters: string
  pdf: string
  previewImages?: string[]
  totalMarks: number | null
  obtainedMarks: number | null
  percentage: string
  sgpa: string
  cgpa: string
}

export type DiplomaSemesterRecord = {
  number: number
  examinationSession: string
  status?: "EX"
  obtainedMarks?: number
  maximumMarks?: number
  percentage?: string
  credits: number
  marksheetImage?: string
  marksheetLabel?: string
}

export type DiplomaSummary = {
  aggregateMarks: string
  overallPercentage: string
  totalCredits: number
  classification: string
}

export type DiplomaCertificate = {
  image: string
  completionDate: string
}

export type SscSubjectResult = {
  name: string
  obtainedMarks: number
  maximumMarks: number
}

export type SscGradeSubject = {
  name: string
  grade: string
}

export type SscResult = {
  schoolName: string
  examination: string
  totalMarks: string
  percentage: string
  result: string
  marksheetImage: string
  subjects: SscSubjectResult[]
  gradeSubjects: SscGradeSubject[]
}

export type Education = {
  slug: string
  qualification: string
  institution: string
  board: string
  period: string
  status: string
  institutionLogo?: string
  universityLogo?: string
  marksheetImages?: string[]
  marksheetPdf?: string
  academicYears?: EducationYear[]
  diplomaSemesters?: DiplomaSemesterRecord[]
  diplomaSummary?: DiplomaSummary
  diplomaCertificate?: DiplomaCertificate
  sscResult?: SscResult
}

export type AcademicSubject = {
  code: string
  name: string
  internal: string
  external: string
  practical: string
  total: string
  grade: string
}

export type AcademicSemester = {
  number: number
  examinationSession: string
  monthYear: string
  sgpa: string
  cgpa: string
  credits: string
  marksheetImage: string
  subjects: AcademicSubject[]
}

// BE semester-level data can be added when verified.
export const beAcademicRecord = {
  cgpa: "9.08",
  fourthYearSgpa: "9.45",
  semesters: Array.from(
    { length: 8 },
    (_, index): AcademicSemester => ({
      number: index + 1,
      examinationSession: "",
      monthYear: "",
      sgpa: "",
      cgpa: "",
      credits: "",
      marksheetImage: "",
      subjects: [],
    }),
  ),
}

export const education: Education[] = [
  {
    slug: "be",
    qualification: "B.E. in Artificial Intelligence and Data Science",
    institution: "Genba Sopanrao Moze College of Engineering, Balewadi, Pune",
    board: "Savitribai Phule Pune University (SPPU)",
    period: "September 2023 - July 2026",
    status: "9.08 CGPA",
    institutionLogo: "/images/GSMCOE.png",
    universityLogo: "/images/sppu.png",

    academicYears: [
      {
        title: "Second Year",
        semesters: "Semester 3 + 4",
        pdf: "/documents/education/be/second-year.pdf",
        previewImages: ["/images/education/be/second-year-page-1.png", "/images/education/be/second-year-page-2.png"],
        totalMarks: 1900,
        obtainedMarks: 1425,
        percentage: "75.00%",
        sgpa: "8.80",
        cgpa: "",
      },
      {
        title: "Third Year",
        semesters: "Semester 5 + 6",
        pdf: "/documents/education/be/third-year.pdf",
        previewImages: ["/images/education/be/third-year-page-1.png", "/images/education/be/third-year-page-2.png"],
        totalMarks: 1800,
        obtainedMarks: 1393,
        percentage: "77.39%",
        sgpa: "9.02",
        cgpa: "",
      },
      {
        title: "Fourth Year",
        semesters: "Semester 7 + 8",
        pdf: "/documents/education/be/fourth-year.pdf",
        previewImages: ["/images/education/be/fourth-year-page-1.png", "/images/education/be/fourth-year-page-2.png"],
        totalMarks: 1500,
        obtainedMarks: 1215,
        percentage: "81.00%",
        sgpa: "9.45",
        cgpa: "9.08",
      },
    ],
  },

  {
    slug: "diploma-computer-technology",
    qualification: "Diploma in Computer Technology",
    institution: "Government Polytechnic, Solapur",
    board: "Maharashtra State Board of Technical Education",
    period: "July 2021 - June 2023",
    status: "81.77%",
    institutionLogo: "/images/GP.jpg",
    universityLogo: "/images/MSBTE.png",

    diplomaSemesters: [
      { number: 3, examinationSession: "Winter 2021", obtainedMarks: 643, maximumMarks: 750, percentage: "85.73%", credits: 31, marksheetImage: "/documents/education/diploma/sem 3.jpg" },
      { number: 4, examinationSession: "Summer 2022", obtainedMarks: 548, maximumMarks: 750, percentage: "73.07%", credits: 30, marksheetImage: "/documents/education/diploma/Sem 4.jpg" },
      { number: 5, examinationSession: "Winter 2022", obtainedMarks: 755, maximumMarks: 900, percentage: "83.89%", credits: 32, marksheetImage: "/documents/education/diploma/sem 5.jpg" },
      { number: 6, examinationSession: "Summer 2023", obtainedMarks: 676, maximumMarks: 850, percentage: "79.53%", credits: 31, marksheetImage: "/documents/education/diploma/Shrikrishna Diploma Final Semester.jpg", marksheetLabel: "View final semester marksheet" },
    ],
    diplomaCertificate: {
      image: "/documents/education/diploma/diploma certificate.jpg",
      completionDate: "29 June 2023",
    },
    diplomaSummary: {
      aggregateMarks: "1431 / 1750",
      overallPercentage: "81.77%",
      totalCredits: 191,
      classification: "First Class Distinction",
    },
  },

  {
    slug: "ssc",
    qualification: "SSC (10th)",
    institution: "Rayat Shikshan Sanstha's New English School Tulshi",
    board:
      "Maharashtra State Board of Secondary and Higher Secondary Education, Pune",
    period: "June 2017 - March 2018",
    status: "78.60%",
    institutionLogo: "/images/NEST.jpg",
    universityLogo: "/images/MSBSHSE.png",
    sscResult: {
      schoolName: "New English School, Tulshi",
      examination: "March 2018",
      totalMarks: "393 / 500",
      percentage: "78.60%",
      result: "PASS",
      marksheetImage: "/documents/education/ssc/ssc-marksheet.jpg",
      subjects: [
        { name: "Marathi (First Language)", obtainedMarks: 85, maximumMarks: 100 },
        { name: "Hindi (Second/Third Language)", obtainedMarks: 78, maximumMarks: 100 },
        { name: "English (Second/Third Language)", obtainedMarks: 69, maximumMarks: 100 },
        { name: "Mathematics", obtainedMarks: 77, maximumMarks: 100 },
        { name: "Science & Technology", obtainedMarks: 65, maximumMarks: 100 },
        { name: "Social Sciences", obtainedMarks: 84, maximumMarks: 100 },
      ],
      gradeSubjects: [
        { name: "Milk & Milk Products", grade: "A" },
        { name: "Health & Physical Education", grade: "A" },
        { name: "Social Service", grade: "A" },
        { name: "Personality Development", grade: "A" },
        { name: "Information Communication Technology", grade: "A" },
      ],
    },
  },
]

export const experiences = [
  {
    slug: "neuai-software-developer-intern",
    organization: "NeuAI Lab",
    organizationLogo: "/images/exprience/neuAIl.jpg",
    certificate: "/images/Certificate/neuai.jpeg",
    role: "Software Developer Intern",
    type: "Internship",
    date: "December 2024 – January 2025",
    duration: "2 months",
    location: "Pune",
    description:
      "Worked as a Software Developer Intern, gaining practical experience in software development and AI-powered applications. Collaborated with experienced developers, contributed to development tasks, explored modern technologies, and strengthened problem-solving and programming skills through practical implementation.",
    responsibilities: [
      "Contributed to software development tasks and AI-powered applications",
      "Collaborated with experienced developers and explored modern technologies",
      "Strengthened problem-solving and programming skills through practical implementation",
    ],
    keywords: [
      "Software Development", "AI Applications", "Python", "Full Stack Development",
      "Problem Solving", "Application Development", "Team Collaboration", "Software Engineering",
    ],
  },
  {
    slug: "codsoft-artificial-intelligence-intern",
    organization: "CodSoft",
    organizationLogo: "/images/exprience/Codsoft.jpeg",
    certificate: "/images/Certificate/CodeSoft%20Ai.png",
    role: "Artificial Intelligence Intern",
    type: "Internship",
    date: "November 2023",
    duration: "1 month",
    location: "Remote",
    description:
      "Completed a 4-week Artificial Intelligence internship focused on machine learning model development, data preprocessing, and AI-based application development. Applied analytical thinking and problem-solving skills to practical AI tasks and worked on implementing machine learning concepts through hands-on projects.",
    responsibilities: [
      "Completed a 4-week virtual internship focused on Artificial Intelligence",
      "Developed machine learning models and prepared data for AI applications",
      "Applied analytical thinking and problem-solving to practical AI tasks",
      "Implemented machine learning concepts through hands-on projects",
    ],
    keywords: [
      "Artificial Intelligence", "Machine Learning", "Python", "Data Preprocessing",
      "Model Development", "AI Applications", "Data Analysis", "Problem Solving",
    ],
  },
  {
    slug: "dk-technos-wordpress-developer-intern",
    organization: "DK Technos",
    organizationLogo: "/images/exprience/dktechnos_logo.webp",
    certificate: "/images/Certificate/DK%20Certificate.pdf",
    role: "WordPress Developer Intern",
    type: "Internship",
    date: "July 2022 – August 2022",
    duration: "2 months",
    location: "Solapur",
    description:
      "Worked as a WordPress Developer Intern, gaining hands-on experience in website development, WordPress customization, theme development, and plugin integration. Explored SEO optimization and responsive web design while contributing to real-world website development projects.",
    responsibilities: [
      "Built and customized websites using WordPress",
      "Worked on theme development and plugin integration",
      "Explored SEO optimization and responsive web design on real-world projects",
    ],
    keywords: [
      "WordPress", "Web Development", "HTML", "CSS", "JavaScript",
      "Theme Customization", "Plugin Integration", "SEO Optimization", "Responsive Web Design",
    ],
  },
  {
    slug: "gssoc-2025",
    organization: "GirlScript Summer of Code 2025",
    organizationLogo: "/images/exprience/girlscriptsoc_logo.jpeg",
    certificate: "/images/Certificate/Shrikrishna_Ashok_Sutar_certificateGSSoC.pdf",
    role: "Project Admin",
    type: "Open Source Contribution",
    date: "2025",
    duration: undefined,
    location: undefined,
    description:
      "Open-source project administration and contributor coordination.",
    responsibilities: [
      "Managing contributors",
      "GitHub issue management",
      "Labels and pull request coordination",
      "Leaderboard management",
      "Contributor badges",
      "Community support",
    ],
    keywords: ["Open Source", "GitHub", "Community", "Project Administration"],
  },
]

export interface Certification {
  slug: string;
  title: string;
  issuer: string;
  date?: string;
  dateLabel?: string;
  category: string;
  previewPath: string;
  filePath: string;
  fileType: "pdf" | "jpg" | "jpeg" | "png";
  issuerLogos?: string[];
  issuerLogoAlt: string;
}

export const certifications: Certification[] = [
  {
    slug: "hackerrank-react-basic", title: "React (Basic)", issuer: "HackerRank", date: "27 Apr, 2025", dateLabel: "Earned", category: "Skills Certification", previewPath: "/images/Certificate/Hackerrank%20react%20.png", filePath: "/images/Certificate/Hackerrank%20react%20.png", fileType: "png", issuerLogoAlt: "HackerRank logo",
  },
  {
    slug: "hackerrank-node-basic", title: "Node (Basic)", issuer: "HackerRank", date: "17 Nov, 2024", dateLabel: "Earned", category: "Skills Certification", previewPath: "/images/Certificate/Node%20(Basic)%20Certificate.png", filePath: "/images/Certificate/Node%20(Basic)%20Certificate.png", fileType: "png", issuerLogoAlt: "HackerRank logo",
  },
  {
    slug: "hackerrank-css-basic", title: "CSS (Basic)", issuer: "HackerRank", date: "07 Nov, 2024", dateLabel: "Earned", category: "Skills Certification", previewPath: "/images/Certificate/CSS%20(Basic)%20Certificate.png", filePath: "/images/Certificate/CSS%20(Basic)%20Certificate.png", fileType: "png", issuerLogoAlt: "HackerRank logo",
  },
  {
    slug: "hackerrank-problem-solving-basic", title: "Problem Solving (Basic)", issuer: "HackerRank", date: "05 Mar, 2025", dateLabel: "Earned", category: "Skills Certification", previewPath: "/images/Certificate/Problem%20Solving%20(Basic)%20Certificate.png", filePath: "/images/Certificate/Problem%20Solving%20(Basic)%20Certificate.png", fileType: "png", issuerLogoAlt: "HackerRank logo",
  },
  {
    slug: "hackerrank-sql-basic", title: "SQL (Basic)", issuer: "HackerRank", date: "25 Nov, 2024", dateLabel: "Earned", category: "Skills Certification", previewPath: "/images/Certificate/SQL%20(Basic)%20Certificate.png", filePath: "/images/Certificate/SQL%20(Basic)%20Certificate.png", fileType: "png", issuerLogoAlt: "HackerRank logo",
  },
  {
    slug: "hackerrank-javascript-basic", title: "JavaScript (Basic)", issuer: "HackerRank", date: "17 Nov, 2024", dateLabel: "Earned", category: "Skills Certification", previewPath: "/images/Certificate/JavaScript%20(Basic)%20Certificate.png", filePath: "/images/Certificate/JavaScript%20(Basic)%20Certificate.png", fileType: "png", issuerLogoAlt: "HackerRank logo",
  },
  {
    slug: "hackerrank-javascript-intermediate", title: "JavaScript (Intermediate)", issuer: "HackerRank", date: "07 Jan, 2025", dateLabel: "Earned", category: "Skills Certification", previewPath: "/images/Certificate/JavaScript%20(Intermediate)%20Certificate.png", filePath: "/images/Certificate/JavaScript%20(Intermediate)%20Certificate.png", fileType: "png", issuerLogoAlt: "HackerRank logo",
  },
  {
    slug: "hackerrank-frontend-developer-react", title: "Frontend Developer (React)", issuer: "HackerRank", date: "17 May, 2025", dateLabel: "Earned", category: "Role Certification", previewPath: "/images/Certificate/Frontend%20Developer%20(React)%20Certificate.png", filePath: "/images/Certificate/Frontend%20Developer%20(React)%20Certificate.png", fileType: "png", issuerLogoAlt: "HackerRank logo",
  },
  {
    slug: "neuai-web-development-internship", title: "Web Development Internship", issuer: "NeuAI Labs", date: "December 2024 - January 2025", dateLabel: "Period", category: "Internship Certificate", previewPath: "/images/Certificate/neuai.jpeg", filePath: "/images/Certificate/neuai.jpeg", fileType: "jpeg", issuerLogos: ["/images/exprience/neuAIl.jpg"], issuerLogoAlt: "NeuAI Labs logo",
  },
  {
    slug: "codsoft-artificial-intelligence-internship", title: "Artificial Intelligence Internship", issuer: "CodSoft", date: "03/12/2023", dateLabel: "Issued", category: "Internship Certificate", previewPath: "/images/Certificate/CodeSoft%20Ai.png", filePath: "/images/Certificate/CodeSoft%20Ai.png", fileType: "png", issuerLogos: ["/images/exprience/Codsoft.jpeg"], issuerLogoAlt: "CodSoft logo",
  },
  {
    slug: "dk-technos-wordpress-development", title: "Word Press Development", issuer: "DK Techno's (Dev Kind Technologies LLP)", date: "4 July - 14 August, 2022", dateLabel: "Completed", category: "Internship Certificate", previewPath: "/images/Certificate/previews/DK%20Certificate-preview.png", filePath: "/images/Certificate/DK%20Certificate.pdf", fileType: "pdf", issuerLogos: ["/images/exprience/dktechnos_logo.webp"], issuerLogoAlt: "DK Technos logo",
  },
  {
    slug: "girlscript-summer-of-code-project-admin", title: "Project Admin · GirlScript Summer of Code 2025", issuer: "GirlScript Foundation", date: "2025", dateLabel: "Year", category: "Open Source Certificate", previewPath: "/images/Certificate/previews/Shrikrishna_Ashok_Sutar_certificateGSSoC-preview.png", filePath: "/images/Certificate/Shrikrishna_Ashok_Sutar_certificateGSSoC.pdf", fileType: "pdf", issuerLogos: ["/images/exprience/girlscriptsoc_logo.jpeg"], issuerLogoAlt: "GirlScript logo",
  },
  {
    slug: "gen-ai-academy", title: "Gen AI Academy", issuer: "Google Cloud & Hack2skill", date: "06 Jun, 2025", dateLabel: "Awarded", category: "Generative AI Certificate", previewPath: "/images/Certificate/Hack%202%20Skill.jpeg", filePath: "/images/Certificate/Hack%202%20Skill.jpeg", fileType: "jpeg", issuerLogos: ["/images/Google%20cloud.png", "/images/Hack%202%20Skill.jpeg"], issuerLogoAlt: "Google Cloud and Hack2skill logos",
  },
];

export interface Achievement {
  slug: string;
  title: string;
  organization: string;
  year: number;
  category: string;
  description: string;
  keywords: string[];
  proofUrl?: string;
}

export const achievements: Achievement[] = [
  {
    slug: "dsa-problems-solved",
    title: "DSA Problems Solved",
    organization: "Problem Solving",
    year: 2025,
    category: "Competitive Programming",
    description:
      "Consistent practice in Data Structures and Algorithms, strengthening problem-solving skills through coding challenges and algorithmic thinking.",
    keywords: ["Data Structures", "Algorithms", "Java", "Problem Solving", "LeetCode", "GeeksforGeeks"],
  },
  {
    slug: "gssoc-project-admin",
    title: "GSSoC'25 Project Admin",
    organization: "GirlScript Summer of Code",
    year: 2025,
    category: "Open Source",
    description:
      "Selected as a Project Admin for GirlScript Summer of Code 2025, contributing to open-source project administration, contributor coordination, issue management, and collaborative development.",
    keywords: ["Open Source", "Project Administration", "GitHub", "Contributor Management", "Community Collaboration"],
    proofUrl: "/images/Certificate/Shrikrishna_Ashok_Sutar_certificateGSSoC.pdf",
  },
  {
    slug: "sih-internal-round",
    title: "Smart India Hackathon 2025",
    organization: "Smart India Hackathon",
    year: 2025,
    category: "Hackathon",
    description:
      "Our team, House of Coders, was nominated for the Smart India Hackathon 2025 Internal Round at Genba Sopanrao Moze College of Engineering, Balewadi.",
    keywords: ["Smart India Hackathon", "Innovation", "Teamwork", "Problem Solving", "Project Development"],
  },
  {
    slug: "google-cloud-arcade-trooper",
    title: "Google Cloud Arcade Trooper",
    organization: "Google Cloud",
    year: 2025,
    category: "Cloud Computing",
    description:
      "Successfully completed the Google Cloud Arcade Trooper challenge, gaining hands-on experience with Google Cloud technologies, practical learning activities, and cloud-based challenges.",
    keywords: ["Google Cloud", "Cloud Computing", "Arcade", "Cloud Technologies", "Hands-on Learning"],
  },
  {
    slug: "acciobuild-2026",
    title: "AccioBuild 2026 Hackathon",
    organization: "AccioJob",
    year: 2026,
    category: "Hackathon",
    description:
      "Participated in the AccioBuild 2026 Hackathon organized by AccioJob and received a Certificate of Participation.",
    keywords: ["AccioJob", "Hackathon", "Innovation", "Development", "Teamwork"],
  },
  {
    slug: "site-craft",
    title: "SITE CRAFT – Web Development Challenge",
    organization: "VAMINT Club, Genba Sopanrao Moze College of Engineering",
    year: 2025,
    category: "Web Development",
    description:
      "Participated in SITE CRAFT, a Web Development Challenge organized by VAMINT Club at Genba Sopanrao Moze College of Engineering, Balewadi.",
    keywords: ["Web Development", "HTML", "CSS", "JavaScript", "Frontend Development"],
  },
  {
    slug: "gdg-solution-challenge",
    title: "GDG on Campus Solution Challenge",
    organization: "Hack2skill & Google Developer Groups",
    year: 2025,
    category: "Innovation Challenge",
    description:
      "Received a Certificate of Achievement for participation in the GDG on Campus Solution Challenge, powered by Hack2skill and supported by Google Developer Groups.",
    keywords: ["Google Developer Groups", "Hack2skill", "Innovation", "Solution Development", "Application Development"],
  },
  {
    slug: "ai-mental-wellness-companion",
    title: "AI Mental Wellness Companion",
    organization: "Bolt Hackathon",
    year: 2025,
    category: "Generative AI",
    description:
      "Developed an AI-powered mental wellness companion designed to support emotional well-being through personalized music therapy, mindful journaling, breathing exercises, and daily affirmations.",
    keywords: ["Generative AI", "Mental Wellness", "AI Applications", "Personalized Experiences", "Music Therapy", "Mindful Journaling"],
  },
  {
    slug: "gen-ai-academy",
    title: "Gen AI Academy",
    organization: "Google Cloud & Hack2skill",
    year: 2025,
    category: "Generative AI",
    description:
      "Successfully completed the Gen AI Academy, a hands-on learning program focused on developing practical knowledge and skills in Generative AI technologies and tools.",
    keywords: ["Generative AI", "Google Cloud", "Hack2skill", "AI Tools", "Google Technologies", "Generative AI Learning"],
  },
];

export const navItems = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Education",
  "Experience",
  "Research",
  "Achievements",
  "Contact",
]

export type ResearchPublication = {
  slug: string
  title: string
  authors: string[]
  journal: string
  publication: string
  published?: string
  description: string
  context?: string
  topics: string[]
  reportedResult?: string
  pdfUrl: string
  publisherLogo: string
  publisherName: string
  publicationUrl?: string
  doi?: string
}

export const researchPublications: ResearchPublication[] = [
  {
    slug: "bank-management-system",
    title: "Bank Management System",
    authors: ["Aniruddha Gunjal", "Kunal Gangurde", "Tejas Paigude", "Omkar Tagade", "Shrikrishna Sutar"],
    journal: "International Journal of Enhanced Research in Management & Computer Applications",
    publication: "Volume 13, Issue 4, April 2024",
    publisherLogo: "/images/research/er-publications.png",
    publisherName: "ER Publications",
    publicationUrl: "https://www.erpublications.com/uploaded_files/download/a-gunjal-k-gangurde-t-paigude-o-tagade-s-sutar_mygJE.pdf",
    description: "Research on a banking account management application supporting account operations and banking tasks, with PHP, HTML, and MySQL.",
    context: "Presented at ICRETETM-2024, organized by GSMCOE, Pune, on 22–23 April 2024.",
    topics: ["PHP", "HTML", "MySQL"],
    pdfUrl: "/Research%20Paper/BMS.pdf",
  },
  {
    slug: "plant-disease-detection-smart-agriculture",
    title: "An Integrated Deep Learning-Based System for Plant Disease Detection and Smart Agriculture",
    authors: ["Tejas Sandeep Paigude", "Shrikrishna Ashok Sutar", "Suchita Ghute"],
    journal: "International Journal on Advanced Computer Theory and Engineering",
    publication: "Volume 15, Issue 2s (2026), pages 54–62",
    published: "19 May 2026",
    publisherLogo: "/images/research/mri-india-journals.png",
    publisherName: "MRI India Journals",
    publicationUrl: "https://journals.mriindia.com/index.php/ijacte/article/view/2972",
    doi: "10.65521/ijacte.v15i2S.2972",
    description: "Research on CNN-based plant disease classification using leaf images and its application in a broader smart-agriculture decision-support system.",
    topics: ["CNN", "MobileNetV2", "Python", "Image processing"],
    reportedResult: "The paper reports 88.4% accuracy for the proposed CNN model.",
    pdfUrl: "/Research%20Paper/HaritNavinya.pdf",
  },
]
