import { motion } from "framer-motion";

const tickerText = [
  "MERN Stack Developer",
  "Building Scalable Applications", 
  "Open to Opportunities",
  "Full Stack Development",
  "Modern Web Solutions",
];

export default function TickerSection() {
  return (
    <section className="bg-primary text-primary-foreground py-4 overflow-hidden" data-testid="ticker-section">
      <motion.div 
        className="flex items-center space-x-8 text-lg font-semibold whitespace-nowrap"
        animate={{ x: ["100%", "-100%"] }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      >
        {[...tickerText, ...tickerText].map((text, index) => (
          <div key={index} className="flex items-center space-x-8">
            <span data-testid={`ticker-text-${index}`}>{text}</span>
            <span>•</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
