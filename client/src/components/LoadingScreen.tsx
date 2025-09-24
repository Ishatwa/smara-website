import { useState, useEffect } from "react";
import logoImage from "@/assets/smara-logo.jpg";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [showTagline, setShowTagline] = useState(false);

  useEffect(() => {
    const taglineTimer = setTimeout(() => setShowTagline(true), 500);
    const completeTimer = setTimeout(onComplete, 2000);

    return () => {
      clearTimeout(taglineTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-background flex flex-col items-center justify-center z-50">
      <div className="text-center space-y-6">
        <div 
          className="animate-in fade-in duration-700 ease-out"
          style={{
            filter: "drop-shadow(0 0 20px hsl(var(--primary) / 0.3))"
          }}
        >
          <img 
            src={logoImage} 
            alt="Smara Logo" 
            className="w-32 h-32 mx-auto rounded-full object-cover"
            data-testid="logo-loading"
          />
        </div>
        
        {showTagline && (
          <p 
            className="text-muted-foreground text-lg font-medium animate-in fade-in duration-500 ease-out"
            data-testid="text-tagline"
          >
            The memory of the Stars within you...
          </p>
        )}
      </div>
    </div>
  );
}