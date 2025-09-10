import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { services } from "../data/services";

export default function Services() {
  return (
    <div className="pt-20" data-testid="services-page">
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h1 
              className="text-4xl font-bold mb-4 gradient-text"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              data-testid="services-title"
            >
              Services
            </motion.h1>
            <motion.p 
              className="text-muted-foreground text-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              data-testid="services-description"
            >
              Professional development services tailored to your needs
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                data-testid={`service-${service.id}`}
              >
                <Card className="h-full shadow-lg hover:shadow-2xl transition-all duration-500 group">
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 rounded-lg flex items-center justify-center mb-6 transition-all duration-300 ${
                      service.color === 'primary' 
                        ? 'bg-primary/10 group-hover:bg-primary' 
                        : 'bg-accent/10 group-hover:bg-accent'
                    }`}>
                      <i className={`${service.icon} text-2xl transition-all duration-300 ${
                        service.color === 'primary' 
                          ? 'text-primary group-hover:text-primary-foreground' 
                          : 'text-accent group-hover:text-accent-foreground'
                      }`}></i>
                    </div>
                    <h3 className={`text-xl font-semibold mb-4 transition-colors duration-300 ${
                      service.color === 'primary' 
                        ? 'group-hover:text-primary' 
                        : 'group-hover:text-accent'
                    }`}>
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      {service.description}
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <i className={`fas fa-check mr-2 ${
                            service.color === 'primary' ? 'text-accent' : 'text-primary'
                          }`}></i>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
