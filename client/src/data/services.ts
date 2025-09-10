export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: 'primary' | 'accent';
  features: string[];
}

export const services: Service[] = [
  {
    id: "fullstack",
    title: "Full Stack Development",
    description: "Complete web application development using modern MERN stack technologies, from concept to deployment with scalable architecture.",
    icon: "fas fa-code",
    color: "primary",
    features: [
      "React.js Frontend",
      "Node.js Backend", 
      "Database Design",
      "API Development"
    ]
  },
  {
    id: "api",
    title: "API Development",
    description: "RESTful and GraphQL API development with proper authentication, documentation, and testing for seamless integration.",
    icon: "fas fa-server",
    color: "accent",
    features: [
      "REST APIs",
      "GraphQL",
      "Authentication",
      "Documentation"
    ]
  },
  {
    id: "database",
    title: "Database Design",
    description: "Efficient database architecture and optimization for MongoDB, PostgreSQL, and other databases with proper indexing and queries.",
    icon: "fas fa-database",
    color: "primary",
    features: [
      "Schema Design",
      "Query Optimization",
      "Data Migration",
      "Performance Tuning"
    ]
  },
  {
    id: "ui-ux",
    title: "UI/UX Development",
    description: "Modern, responsive user interfaces with exceptional user experience, accessibility compliance, and cross-browser compatibility.",
    icon: "fas fa-paint-brush",
    color: "accent",
    features: [
      "Responsive Design",
      "Accessibility",
      "Performance",
      "Cross-browser"
    ]
  },
  {
    id: "devops",
    title: "Deployment & DevOps",
    description: "Cloud deployment, CI/CD pipeline setup, monitoring, and maintenance for reliable and scalable application hosting.",
    icon: "fas fa-cloud",
    color: "primary",
    features: [
      "Cloud Deployment",
      "CI/CD Pipelines",
      "Monitoring",
      "Maintenance"
    ]
  },
  {
    id: "consultation",
    title: "Technical Consultation",
    description: "Strategic guidance on technology choices, architecture decisions, and best practices for your development projects.",
    icon: "fas fa-lightbulb",
    color: "accent",
    features: [
      "Architecture Review",
      "Technology Stack",
      "Best Practices",
      "Code Review"
    ]
  }
];
