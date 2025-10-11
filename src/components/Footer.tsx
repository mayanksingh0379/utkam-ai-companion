import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link to="/about" className="hover:text-foreground smooth-transition">
              About
            </Link>
            <Link to="/chat" className="hover:text-foreground smooth-transition">
              Chat
            </Link>
            <Link to="/portfolio" className="hover:text-foreground smooth-transition">
              Portfolio
            </Link>
            <a href="#" className="hover:text-foreground smooth-transition">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground smooth-transition">
              Contact
            </a>
          </div>
          
          <p className="text-sm text-muted-foreground">
            © 2025 Utkam.ai — Built with Intelligence.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
