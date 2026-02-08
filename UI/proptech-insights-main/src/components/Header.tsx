import { Building2, Sparkles } from "lucide-react";

const Header = () => {
  return (
    <header className="relative z-10 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-effect">
              <Building2 className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display font-bold text-lg gradient-text">
                PropTech AI - Vo Hoang Tuan
              </h1>
              <p className="text-xs text-muted-foreground">
                Khuyến nghị bất động sản
              </p>
            </div>
          </div>

          {/* Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 border border-border/50">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-muted-foreground">
              Demo Nghiên Cứu
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
