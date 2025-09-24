import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Heart } from "lucide-react";

interface ConfirmationScreenProps {
  onHome: () => void;
}

export default function ConfirmationScreen({ onHome }: ConfirmationScreenProps) {
  return (
    <div className="min-h-screen bg-background p-6 flex items-center justify-center">
      <Card className="p-8 max-w-md mx-auto text-center space-y-6">
        <div className="space-y-4">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
            <Check className="w-8 h-8 text-primary" />
          </div>
          
          <div className="space-y-2">
            <h1 
              className="text-2xl font-bold text-foreground"
              data-testid="text-success-title"
            >
              Yay! Booking confirmed
            </h1>
            <div className="flex items-center justify-center gap-1">
              <Star className="w-4 h-4 text-primary fill-current" />
              <Star className="w-4 h-4 text-primary fill-current" />
              <Star className="w-4 h-4 text-primary fill-current" />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Badge 
            variant="secondary" 
            className="px-4 py-2"
            data-testid="badge-whatsapp-info"
          >
            We'll WhatsApp you on YOUR NUMBER within 10 mins!
          </Badge>

          <div className="bg-accent/10 p-4 rounded-lg space-y-2">
            <div className="flex items-center justify-center gap-1 text-accent-foreground">
              <Heart className="w-4 h-4" />
              <span className="text-sm font-medium">Charity Impact</span>
            </div>
            <p 
              className="text-xs text-muted-foreground"
              data-testid="text-charity-impact"
            >
              P.S. Part of your payment will help feed stray animals and people in need
            </p>
          </div>
        </div>

        <div className="pt-4">
          <Button 
            onClick={onHome}
            variant="outline"
            className="w-full hover-elevate"
            data-testid="button-back-home"
          >
            Back to Home
          </Button>
        </div>
      </Card>
    </div>
  );
}