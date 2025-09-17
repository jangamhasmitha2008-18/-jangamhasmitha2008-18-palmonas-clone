import { useState } from "react";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Best Sellers", href: "#bestsellers" },
    { name: "Necklaces", href: "#necklaces" },
    { name: "Earrings", href: "#earrings" },
    { name: "Bracelets", href: "#bracelets" },
    { name: "Rings", href: "#rings" },
  ];

  return (
    <>
      {/* Promotional Banner */}
      <div className="bg-primary text-primary-foreground py-2 px-4 text-sm text-center">
        Extra 10% OFF on 1st Order | Code: HELLO10
      </div>
      
      {/* Main Header */}
      <header className="bg-background border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-2xl font-bold tracking-wider">PALMONAS</h1>
            </div>

            {/* Search Bar (Desktop) */}
            <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search for products"
                  className="pl-10 bg-muted border-0 focus:ring-1 focus:ring-gold"
                />
              </div>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="hidden md:flex">
                <User className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -top-2 -right-2 bg-gold text-primary text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  0
                </span>
              </Button>
              
              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Navigation (Desktop) */}
          <nav className="hidden md:flex items-center justify-center space-x-8 mt-4 pt-4 border-t border-border">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-foreground hover:text-gold transition-luxury text-sm font-medium"
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="container mx-auto px-4 py-4">
              {/* Mobile Search */}
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search for products"
                    className="pl-10 bg-muted border-0"
                  />
                </div>
              </div>
              
              {/* Mobile Navigation */}
              <nav className="space-y-3">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="block text-foreground hover:text-gold transition-luxury py-2 text-sm font-medium"
                  >
                    {item.name}
                  </a>
                ))}
                <a
                  href="#account"
                  className="block text-foreground hover:text-gold transition-luxury py-2 text-sm font-medium"
                >
                  My Account
                </a>
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* Free Shipping Banner */}
      <div className="bg-pearl text-charcoal py-2 px-4 text-sm text-center">
        Free Shipping on Orders above $200
      </div>
    </>
  );
};

export default Header;