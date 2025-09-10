import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12" data-testid="footer">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold gradient-text mb-4" data-testid="footer-name">Abbas Ali</h3>
            <p className="text-muted-foreground mb-6 max-w-md" data-testid="footer-description">
              Full Stack MERN Developer passionate about creating exceptional web experiences 
              and scalable applications that make a difference.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                data-testid="social-linkedin"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                data-testid="social-github"
              >
                <i className="fab fa-github"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                data-testid="social-twitter"
              >
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors duration-300" data-testid="footer-link-home">Home</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors duration-300" data-testid="footer-link-about">About</Link></li>
              <li><Link href="/projects" className="hover:text-primary transition-colors duration-300" data-testid="footer-link-projects">Projects</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors duration-300" data-testid="footer-link-services">Services</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center">
                <i className="fas fa-envelope mr-2 text-primary"></i>
                <span data-testid="contact-email">abbasallibaloch@gmail.com</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-phone mr-2 text-accent"></i>
                <span data-testid="contact-phone">03370616691</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-map-marker-alt mr-2 text-primary"></i>
                <span data-testid="contact-location">Available Worldwide</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p data-testid="copyright">&copy; 2024 Abbas Ali. All rights reserved. Built with ❤️ using MERN Stack.</p>
        </div>
      </div>
    </footer>
  );
}
