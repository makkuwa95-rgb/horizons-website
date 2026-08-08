import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [logoError, setLogoError] = useState(false);

  const renderLogo = () => {
    const sizeClasses = "h-[40px] md:h-[50px] w-auto";

    if (logoError) {
      return (
        <div className="flex items-center">
          <span className="text-2xl font-bold font-serif text-primary">Flowza</span>
          <span className="text-2xl font-light font-serif ml-1 text-secondary-foreground">Creations</span>
        </div>
      );
    }

    return (
      <img 
        src="https://horizons-cdn.hostinger.com/056392b9-9fa6-45e8-bd7f-32dd7b8b5f47/0b481413824683e5143f7019d5e6df90.jpg" 
        alt="Flowza Creations Logo" 
        className={`logo-image ${sizeClasses} rounded-sm shadow-sm`}
        onError={() => setLogoError(true)}
        loading="lazy"
      />
    );
  };

  return (
    <footer className="bg-secondary text-secondary-foreground mt-20 border-t border-border/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-5 lg:col-span-4">
            <Link to="/" className="logo-link mb-6" aria-label="Go to homepage">
              {renderLogo()}
            </Link>
            <p className="text-base opacity-90 leading-relaxed max-w-sm mt-4 text-secondary-foreground/90">
              Premium digital products for creative professionals. Elevate your brand with our professionally designed, botanical-inspired templates.
            </p>
          </div>

          <div className="md:col-span-3 lg:col-span-2 lg:col-start-7">
            <h3 className="font-semibold text-lg mb-6 font-serif">Quick Links</h3>
            <nav className="flex flex-col space-y-3">
              <Link to="/shop" className="text-base opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                Shop Collection
              </Link>
              <Link to="/about" className="text-base opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                Our Story
              </Link>
              <Link to="/" className="text-base opacity-80 hover:opacity-100 hover:text-primary transition-colors">
                Contact Us
              </Link>
            </nav>
          </div>

          <div className="md:col-span-4 lg:col-span-3">
            <h3 className="font-semibold text-lg mb-6 font-serif">Connect With Us</h3>
            <div className="flex space-x-5">
              <a href="#" className="opacity-80 hover:opacity-100 hover:text-primary transition-colors bg-background/50 p-2 rounded-full" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="opacity-80 hover:opacity-100 hover:text-primary transition-colors bg-background/50 p-2 rounded-full" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="opacity-80 hover:opacity-100 hover:text-primary transition-colors bg-background/50 p-2 rounded-full" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="opacity-80 hover:opacity-100 hover:text-primary transition-colors bg-background/50 p-2 rounded-full" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm opacity-80">
          <p className="text-secondary-foreground/80">&copy; {currentYear} Flowza Creations. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/" className="hover:opacity-100 hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link to="/" className="hover:opacity-100 hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;