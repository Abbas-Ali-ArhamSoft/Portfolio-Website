export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  additionalImages: string[];
  technologies: string[];
  features: string[];
}

export const projects: Project[] = [
  {
    id: "ecommerce",
    title: "MERN E-Commerce Platform",
    shortDescription: "Full-stack e-commerce solution with modern UI",
    description: "A comprehensive e-commerce platform built with the MERN stack, featuring a modern responsive design, secure payment integration, and robust admin panel for inventory management. The platform includes advanced features like product recommendations, real-time inventory tracking, and comprehensive analytics.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    additionalImages: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Stripe API", "JWT", "Redux", "Tailwind CSS"],
    features: [
      "User Authentication & Authorization",
      "Product Catalog with Search & Filters", 
      "Shopping Cart & Wishlist",
      "Secure Payment Integration (Stripe)",
      "Order Management System",
      "Admin Panel with Analytics",
      "Responsive Design"
    ]
  },
  {
    id: "chat",
    title: "Real-Time Chat App",
    shortDescription: "Socket.io powered messaging platform",
    description: "A modern real-time messaging platform built with Socket.io for instant communication. Features include private and group chats, file sharing, emoji reactions, typing indicators, and online status. The application supports multiple chat rooms and provides a seamless user experience.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    additionalImages: [
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
    ],
    technologies: ["React.js", "Socket.io", "Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary", "Material-UI"],
    features: [
      "Real-time Messaging with Socket.io",
      "Private & Group Chat Rooms",
      "File & Image Sharing",
      "Emoji Reactions & Typing Indicators",
      "Online Status & Last Seen",
      "Message History & Search",
      "Mobile Responsive Design"
    ]
  },
  {
    id: "resume",
    title: "Resume Builder Web App",
    shortDescription: "Dynamic CV creation tool with templates",
    description: "An intuitive resume creation tool that allows users to build professional resumes using multiple templates. Features drag-and-drop editing, real-time preview, section customization, and PDF export functionality. The application includes a template gallery and advanced formatting options.",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    additionalImages: [
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
    ],
    technologies: ["Vue.js", "Node.js", "Express.js", "MongoDB", "PDF.js", "Vuex", "Tailwind CSS", "Draggable"],
    features: [
      "Multiple Professional Templates",
      "Drag & Drop Section Editor",
      "Real-time Preview",
      "PDF Export & Download",
      "Custom Section Creation",
      "Auto-save Functionality",
      "Responsive Design"
    ]
  },
  {
    id: "task",
    title: "Task Management System",
    shortDescription: "Comprehensive project management tool",
    description: "A comprehensive project management tool featuring Kanban boards, team collaboration, time tracking, and progress analytics. The system supports multiple projects, task assignments, deadlines, and comprehensive reporting for enhanced productivity.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    additionalImages: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
    ],
    technologies: ["React.js", "GraphQL", "Apollo Client", "Node.js", "PostgreSQL", "Redis", "Docker", "Chart.js"],
    features: [
      "Kanban Board Interface",
      "Team Collaboration Tools",
      "Time Tracking & Reporting",
      "Task Assignment & Deadlines",
      "Progress Analytics",
      "File Attachments",
      "Mobile App Support"
    ]
  },
  {
    id: "blog",
    title: "Blogging Platform",
    shortDescription: "Modern content management system",
    description: "A feature-rich blogging platform with a modern content management system. Includes rich text editing, media management, SEO optimization, social sharing, and analytics. The platform supports multiple authors, categories, and advanced publishing workflows.",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    additionalImages: [
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
    ],
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe", "AWS S3", "Vercel", "TailwindCSS"],
    features: [
      "Rich Text Editor with Media Support",
      "SEO Optimization Tools",
      "Social Media Integration",
      "Analytics & Insights",
      "Multi-author Support",
      "Comment System",
      "Newsletter Integration"
    ]
  }
];
