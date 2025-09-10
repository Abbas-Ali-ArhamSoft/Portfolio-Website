import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

const skills = [
  { name: "Frontend Development", percentage: 95, color: "primary" },
  { name: "Backend Development", percentage: 90, color: "accent" },
  { name: "Database Design", percentage: 85, color: "primary" },
  { name: "DevOps & Deployment", percentage: 80, color: "accent" },
];

const techStack = [
  "React.js", "Node.js", "MongoDB", "Express.js", 
  "TypeScript", "Next.js", "PostgreSQL", "AWS"
];

export default function About() {
  const progressRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const progressBar = entry.target as HTMLDivElement;
            const percentage = progressBar.getAttribute('data-percentage');
            progressBar.style.setProperty('--progress-width', `${percentage}%`);
            progressBar.classList.add('animate-progress');
          }
        });
      },
      { threshold: 0.5 }
    );

    progressRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="pt-20" data-testid="about-page">
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h1 className="text-4xl font-bold mb-6 gradient-text" data-testid="about-title">About Me</h1>
              <p className="text-muted-foreground text-lg mb-6" data-testid="about-description-1">
                I'm a passionate Full Stack MERN Developer with expertise in building scalable web applications. 
                I love crafting clean, efficient code and creating exceptional user experiences.
              </p>
              <p className="text-muted-foreground text-lg mb-8" data-testid="about-description-2">
                With a strong foundation in both frontend and backend technologies, I bring ideas to life 
                through modern web solutions that are both beautiful and functional.
              </p>
              
              <div className="flex flex-wrap gap-4">
                {techStack.map((tech, index) => (
                  <motion.span 
                    key={tech}
                    className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      index % 2 === 0 
                        ? "bg-primary/10 text-primary" 
                        : "bg-accent/10 text-accent"
                    }`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    data-testid={`tech-${tech.toLowerCase().replace('.', '')}`}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold mb-8" data-testid="skills-title">Technical Skills</h3>
              
              {skills.map((skill, index) => (
                <div key={skill.name} className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium" data-testid={`skill-name-${index}`}>{skill.name}</span>
                    <span className="text-sm text-muted-foreground" data-testid={`skill-percentage-${index}`}>
                      {skill.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-3">
                    <div
                      ref={(el) => (progressRefs.current[index] = el)}
                      className={`h-3 rounded-full ${
                        skill.color === 'primary' ? 'bg-primary' : 'bg-accent'
                      }`}
                      data-percentage={skill.percentage}
                      style={{ width: '0%', animationDelay: `${index * 0.5}s` }}
                      data-testid={`skill-progress-${index}`}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
