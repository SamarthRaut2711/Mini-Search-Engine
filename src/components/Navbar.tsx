import { Link, useLocation } from "react-router-dom";
import { Search } from "lucide-react";
import { Button } from "./ui/button";

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary">
            <Search className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Mini Search Engine
          </span>
        </Link>
        
        <div className="flex items-center gap-1">
          <Button
            variant={isActive("/") ? "default" : "ghost"}
            asChild
            className="transition-smooth"
          >
            <Link to="/">Home</Link>
          </Button>
          <Button
            variant={isActive("/search") ? "default" : "ghost"}
            asChild
            className="transition-smooth"
          >
            <Link to="/search">Search</Link>
          </Button>
          <Button
            variant={isActive("/concepts") ? "default" : "ghost"}
            asChild
            className="transition-smooth"
          >
            <Link to="/concepts">DSA Concepts</Link>
          </Button>
          <Button
            variant={isActive("/features") ? "default" : "ghost"}
            asChild
            className="transition-smooth"
          >
            <Link to="/features">Features</Link>
          </Button>
          <Button
            variant={isActive("/about") ? "default" : "ghost"}
            asChild
            className="transition-smooth"
          >
            <Link to="/about">About</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
