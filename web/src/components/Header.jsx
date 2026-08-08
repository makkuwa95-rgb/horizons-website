import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { useCart } from '@/hooks/useCart';

const Header = ({ onCartOpen }) => {
  const location = useLocation();
  const { cartItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/shop', label: 'Shop' },
    { path: '/about', label: 'About' },
  ];

  const isActive = (path) => location.pathname === path;

  const renderLogo = (isMobileMenu = false) => {
    const sizeClasses = isMobileMenu ? "h-[50px] w-auto" : "h-[50px] md:h-[60px] w-auto";
    
    if (logoError) {
      return (
        <div className="flex items-center">
          <span className="text-2xl md:text-3xl font-bold font-serif text-primary">Flowza</span>
          <span className="text-2xl md:text-3xl font-light font-serif ml-1 text-foreground">Creations</span>
        </div>
      );
    }

    return (
      <img 
        src="https://horizons-cdn.hostinger.com/056392b9-9fa6-45e8-bd7f-32dd7b8b5f47/0b481413824683e5143f7019d5e6df90.jpg" 
        alt="Flowza Creations Logo" 
        className={`logo-image ${sizeClasses} rounded-sm`}
        onError={() => setLogoError(true)}
        loading="eager"
      />
    );
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="logo-link py-2 mr-8" aria-label="Go to homepage">
            {renderLogo()}
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-base font-medium transition-colors hover:text-primary relative ${
                  isActive(link.path) ? 'text-primary' : 'text-foreground/80'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="absolute -bottom-[29px] left-0 right-0 h-0.5 bg-primary" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4 ml-auto md:ml-0">
            <Button
              variant="ghost"
              size="icon"
              className="relative text-foreground/80 hover:text-primary hover:bg-primary/10 transition-colors"
              onClick={onCartOpen}
              aria-label="Open shopping cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center shadow-sm">
                  {cartItemCount}
                </span>
              )}
            </Button>

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" className="text-foreground/80 hover:text-primary hover:bg-primary/10 transition-colors">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 sm:w-80">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col space-y-6 mt-8">
                  <div className="logo-link justify-start mb-4">
                    {renderLogo(true)}
                  </div>
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-lg font-medium transition-colors hover:text-primary ${
                        isActive(link.path) ? 'text-primary' : 'text-foreground/80'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;