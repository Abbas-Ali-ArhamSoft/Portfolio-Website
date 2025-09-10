import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const experiences = [
  {
    title: "Senior Full Stack Developer",
    company: "TechCorp Solutions",
    period: "2022 - Present",
    description: "Leading development of scalable web applications using MERN stack. Mentoring junior developers and implementing best practices for code quality and performance.",
    color: "primary"
  },
  {
    title: "Full Stack Developer", 
    company: "WebDev Agency",
    period: "2020 - 2022",
    description: "Developed and maintained multiple client projects using React, Node.js, and MongoDB. Collaborated with design teams to create responsive and user-friendly interfaces.",
    color: "accent"
  },
  {
    title: "Frontend Developer",
    company: "StartupHub", 
    period: "2019 - 2020",
    description: "Built modern web applications with React and TypeScript. Focused on creating exceptional user experiences and optimizing application performance.",
    color: "muted"
  }
];

const education = [
  {
    title: "Computer Science Degree",
    institution: "Tech University",
    period: "2015 - 2019", 
    description: "Bachelor's degree in Computer Science with focus on web development, algorithms, and software engineering principles.",
    color: "accent"
  },
  {
    title: "Web Development Bootcamp",
    institution: "CodeAcademy Pro",
    period: "2019",
    description: "Intensive full-stack web development program covering React, Node.js, MongoDB, and modern development practices.",
    color: "primary"
  },
  {
    title: "Various Certifications",
    institution: "Multiple Platforms",
    period: "2020 - 2023",
    description: "AWS Cloud Practitioner, MongoDB Developer Certification, React Advanced Patterns, and Node.js Professional certification.",
    color: "muted"
  }
];

export default function Resume() {
  const { toast } = useToast();

  const handleDownload = () => {
    toast({
      title: "Resume Download",
      description: "Resume download would be implemented here. This is a demo version.",
    });
  };

  return (
    <div className="pt-20" data-testid="resume-page">
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h1 
              className="text-4xl font-bold mb-4 gradient-text"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              data-testid="resume-title"
            >
              Resume
            </motion.h1>
            <motion.p 
              className="text-muted-foreground text-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              data-testid="resume-description"
            >
              My professional journey and qualifications
            </motion.p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {/* Download Resume Button */}
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Button 
                onClick={handleDownload}
                size="lg"
                className="hover:scale-105 transition-all duration-300 px-8 py-4"
                data-testid="button-download-resume"
              >
                <i className="fas fa-download mr-2"></i>
                Download Resume
              </Button>
            </motion.div>
            
            {/* Experience Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Experience */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-semibold mb-8 flex items-center" data-testid="experience-title">
                  <i className="fas fa-briefcase mr-3 text-primary"></i>
                  Experience
                </h3>
                
                <div className="space-y-8">
                  {experiences.map((exp, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.2 }}
                      viewport={{ once: true }}
                      className="relative pl-8 border-l-2 border-primary/20"
                      data-testid={`experience-${index}`}
                    >
                      <div className={`absolute -left-2 top-0 w-4 h-4 rounded-full ${
                        exp.color === 'primary' ? 'bg-primary animate-pulse' : 
                        exp.color === 'accent' ? 'bg-accent' : 'bg-muted-foreground'
                      }`}></div>
                      <Card className="shadow-lg">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold text-lg">{exp.title}</h4>
                            <span className={`text-sm px-2 py-1 rounded ${
                              exp.color === 'primary' ? 'bg-primary/10 text-primary' :
                              exp.color === 'accent' ? 'bg-accent/10 text-accent' : 'bg-muted text-muted-foreground'
                            }`}>
                              {exp.period}
                            </span>
                          </div>
                          <p className={`font-medium mb-2 ${
                            exp.color === 'primary' ? 'text-accent' : 'text-primary'
                          }`}>
                            {exp.company}
                          </p>
                          <p className="text-muted-foreground text-sm">
                            {exp.description}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              {/* Education */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-semibold mb-8 flex items-center" data-testid="education-title">
                  <i className="fas fa-graduation-cap mr-3 text-accent"></i>
                  Education
                </h3>
                
                <div className="space-y-8">
                  {education.map((edu, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.2 }}
                      viewport={{ once: true }}
                      className="relative pl-8 border-l-2 border-accent/20"
                      data-testid={`education-${index}`}
                    >
                      <div className={`absolute -left-2 top-0 w-4 h-4 rounded-full ${
                        edu.color === 'accent' ? 'bg-accent animate-pulse' : 
                        edu.color === 'primary' ? 'bg-primary' : 'bg-muted-foreground'
                      }`}></div>
                      <Card className="shadow-lg">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold text-lg">{edu.title}</h4>
                            <span className={`text-sm px-2 py-1 rounded ${
                              edu.color === 'accent' ? 'bg-accent/10 text-accent' :
                              edu.color === 'primary' ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
                            }`}>
                              {edu.period}
                            </span>
                          </div>
                          <p className={`font-medium mb-2 ${
                            edu.color === 'accent' ? 'text-primary' : 'text-accent'
                          }`}>
                            {edu.institution}
                          </p>
                          <p className="text-muted-foreground text-sm">
                            {edu.description}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
