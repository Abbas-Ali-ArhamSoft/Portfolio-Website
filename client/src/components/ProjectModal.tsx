import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { projects } from "../data/projects";
import { useEffect } from "react";

interface ProjectModalProps {
  projectId: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ projectId, isOpen, onClose }: ProjectModalProps) {
  const project = projects.find(p => p.id === projectId);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = 'auto';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-testid={`project-modal-${projectId}`}
        >
          <motion.div
            className="bg-card rounded-xl max-w-4xl max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold gradient-text" data-testid={`modal-title-${projectId}`}>
                  {project.title}
                </h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="text-muted-foreground hover:text-foreground"
                  data-testid={`modal-close-${projectId}`}
                >
                  <i className="fas fa-times text-2xl"></i>
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full rounded-lg mb-4"
                  />
                  
                  <div className="grid grid-cols-2 gap-2">
                    {project.additionalImages.map((img, index) => (
                      <img 
                        key={index}
                        src={img} 
                        alt={`${project.title} ${index + 1}`}
                        className="w-full rounded-lg"
                      />
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-4">Project Overview</h3>
                  <p className="text-muted-foreground mb-6" data-testid={`modal-description-${projectId}`}>
                    {project.description}
                  </p>
                  
                  <h4 className="font-semibold mb-3">Key Features</h4>
                  <ul className="text-muted-foreground space-y-2 mb-6">
                    {project.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <i className="fas fa-check text-primary mr-2"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <h4 className="font-semibold mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span 
                        key={index}
                        className={`px-3 py-1 rounded-full text-sm ${
                          index % 2 === 0 
                            ? "bg-primary/10 text-primary" 
                            : "bg-accent/10 text-accent"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
