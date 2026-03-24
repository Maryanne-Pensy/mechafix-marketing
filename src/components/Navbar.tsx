import { Wrench } from "lucide-react";

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
    <div className="container mx-auto flex items-center justify-between h-16 px-4">
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
          <Wrench className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="font-display text-xl font-bold text-foreground">MechaFix</span>
      </div>
      <a href="#waitlist" className="bg-primary text-primary-foreground hover:bg-primary-dark px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors">
        Get Early Access
      </a>
    </div>
  </nav>
);

export default Navbar;
