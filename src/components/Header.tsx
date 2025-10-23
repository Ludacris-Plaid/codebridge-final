import { Link, useLocation } from "react-router-dom";
import { Home, Building2, FileText, Info } from "lucide-react";
import logo from "@/assets/homebridge-logo.png";

const Header = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/rentals", label: "Rentals", icon: Building2 },
    { path: "/our-vision", label: "Our Vision", icon: Info },
    { path: "/apply", label: "Apply Now", icon: FileText },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center transition-transform hover:scale-105">
            <img src={logo} alt="Homebridge of Edmonton" className="h-20 w-auto sm:h-24" />
          </Link>
          
          <nav className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground ${
                    isActive(item.path) ? "bg-accent text-accent-foreground" : "text-foreground/80"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
