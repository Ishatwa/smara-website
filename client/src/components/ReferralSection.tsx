import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gift, Users, Zap } from "lucide-react";

interface ReferralSectionProps {
  onGetReferralLink: () => void;
}

export default function ReferralSection({ onGetReferralLink }: ReferralSectionProps) {
  return (
    <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <Gift className="w-6 h-6 text-primary" />
          <h3 
            className="text-xl font-bold text-foreground"
            data-testid="text-referral-title"
          >
            Want 20% OFF?
          </h3>
        </div>
        
        <p 
          className="text-muted-foreground"
          data-testid="text-referral-description"
        >
          Refer a friend and both get discount on your next session!
        </p>

        <div className="space-y-3 text-left">
          <h4 className="font-medium text-foreground">How it works:</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center text-xs font-medium text-primary">
                1
              </div>
              <span>Share your unique referral link</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center text-xs font-medium text-primary">
                2
              </div>
              <span>Friend books their first session</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center text-xs font-medium text-primary">
                3
              </div>
              <span>Both get 20% off coupon code! 🎉</span>
            </div>
          </div>
        </div>

        <Button 
          onClick={onGetReferralLink}
          className="w-full hover-elevate"
          data-testid="button-get-referral-link"
        >
          Get Your Referral Link
        </Button>
      </div>
    </Card>
  );
}