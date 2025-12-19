import { Fish } from 'lucide-react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className = '', showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
          <Fish className="w-6 h-6 text-primary-foreground" />
        </div>
        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-fish-gold border-2 border-background" />
      </div>
      {showText && (
        <div className="flex flex-col">
          <span className="font-display font-bold text-lg leading-tight text-foreground">
            Budalangi
          </span>
          <span className="text-xs text-muted-foreground leading-tight">Fish Market</span>
        </div>
      )}
    </div>
  );
}
