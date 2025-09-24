import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ServiceCardProps {
  title: string;
  price: string;
  referralPrice: string;
  duration: string;
  description: string;
  charityNote: string;
  buttonText: string;
  onBook: () => void;
  isPopular?: boolean;
}

export default function ServiceCard({ 
  title, 
  price, 
  referralPrice,
  duration, 
  description, 
  charityNote, 
  buttonText, 
  onBook,
  isPopular = false 
}: ServiceCardProps) {
  return (
    <Card className="relative p-6 space-y-4 hover-elevate h-full flex flex-col">
      {isPopular && (
        <Badge 
          className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground"
          data-testid="badge-popular"
        >
          Most Popular
        </Badge>
      )}
      
      <div className="space-y-2">
        <h3 
          className="text-xl font-semibold text-foreground"
          data-testid={`text-service-title-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {title}
        </h3>
        <div className="space-y-1">
          <div className="flex items-baseline gap-2">
            <span 
              className="text-2xl font-bold text-primary"
              data-testid={`text-price-${title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {price}
            </span>
            <span 
              className="text-sm text-muted-foreground"
              data-testid={`text-duration-${title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {duration}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm text-accent-foreground font-medium">
              {referralPrice} with referral
            </span>
            <span className="text-xs text-primary">✨</span>
          </div>
        </div>
      </div>

      <p 
        className="text-muted-foreground flex-grow"
        data-testid={`text-description-${title.toLowerCase().replace(/\s+/g, '-')}`}
      >
        {description}
      </p>

      <div className="space-y-3">
        <p 
          className="text-xs text-accent-foreground bg-accent/20 p-2 rounded-md"
          data-testid={`text-charity-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {charityNote}
        </p>
        
        <Button 
          onClick={onBook}
          className="w-full hover-elevate"
          data-testid={`button-book-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {buttonText}
        </Button>
      </div>
    </Card>
  );
}