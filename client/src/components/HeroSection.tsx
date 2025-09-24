import { Button } from "@/components/ui/button";
import logoImage from "@/assets/smara-logo.jpg";

interface HeroSectionProps {
  onExploreServices: () => void;
}

export default function HeroSection({ onExploreServices }: HeroSectionProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background flex flex-col items-center justify-center p-6">
      <div className="text-center space-y-8 max-w-2xl mx-auto">
        <div className="space-y-4">
          <img 
            src={logoImage} 
            alt="Smara Logo" 
            className="w-24 h-24 mx-auto rounded-full object-cover shadow-lg"
            data-testid="logo-hero"
          />
          <p 
            className="text-muted-foreground text-sm font-medium"
            data-testid="text-tagline-hero"
          >
            The memory of the Stars within you...
          </p>
        </div>

        <div className="space-y-4">
          <h1 
            className="text-4xl md:text-5xl font-bold text-foreground leading-tight"
            data-testid="text-headline"
          >
            Got questions? The stars have answers.
          </h1>
          <p 
            className="text-lg text-muted-foreground max-w-md mx-auto"
            data-testid="text-subheading"
          >
            Quick AF astro guidance + someone who actually listens. No judge zone.
          </p>
        </div>

        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 max-w-md mx-auto">
          <p 
            className="text-primary font-medium text-center"
            data-testid="text-referral-badge"
          >
            Refer friends, get 20% off on all services! 👇
          </p>
        </div>

        <Button 
          onClick={onExploreServices}
          size="lg"
          className="text-lg px-8 py-6 hover-elevate"
          data-testid="button-explore-services"
        >
          Explore Services
        </Button>
      </div>
    </div>
  );
}