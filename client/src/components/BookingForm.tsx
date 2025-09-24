import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

interface BookingFormProps {
  serviceType: string;
  price: string;
  onSubmit: (formData: BookingFormData) => void;
  onBack: () => void;
}

export interface BookingFormData {
  fullName: string;
  dateOfBirth: string;
  birthTime: string;
  birthPlace: string;
  mainQuestion: string;
  whatsappNumber: string;
  agreesToTerms: boolean;
}

export default function BookingForm({ serviceType, price, onSubmit, onBack }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: "",
    dateOfBirth: "",
    birthTime: "",
    birthPlace: "",
    mainQuestion: "",
    whatsappNumber: "8982355933",
    agreesToTerms: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreesToTerms) {
      alert("Please agree to the terms before proceeding");
      return;
    }
    onSubmit(formData);
  };

  const handleInputChange = (field: keyof BookingFormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-6"
          data-testid="button-back"
        >
          ← Back to Services
        </Button>

        <Card className="p-8">
          <div className="text-center mb-8">
            <h1 
              className="text-2xl md:text-3xl font-bold text-foreground mb-2"
              data-testid="text-form-title"
            >
              Almost there! Share your deets
            </h1>
            <p 
              className="text-muted-foreground"
              data-testid="text-service-info"
            >
              Booking: {serviceType} • {price}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => handleInputChange("fullName", e.target.value)}
                required
                data-testid="input-full-name"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                  required
                  data-testid="input-date-of-birth"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="birthTime">
                  Birth Time <span className="text-muted-foreground">(Optional but better accuracy)</span>
                </Label>
                <Input
                  id="birthTime"
                  type="time"
                  value={formData.birthTime}
                  onChange={(e) => handleInputChange("birthTime", e.target.value)}
                  data-testid="input-birth-time"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="birthPlace">Birth Place</Label>
              <Input
                id="birthPlace"
                value={formData.birthPlace}
                onChange={(e) => handleInputChange("birthPlace", e.target.value)}
                required
                data-testid="input-birth-place"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mainQuestion">Your Main Question</Label>
              <Textarea
                id="mainQuestion"
                placeholder="Spill your questions here 👇"
                value={formData.mainQuestion}
                onChange={(e) => handleInputChange("mainQuestion", e.target.value)}
                required
                className="min-h-24"
                data-testid="input-main-question"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="whatsappNumber">WhatsApp Number</Label>
              <Input
                id="whatsappNumber"
                value={formData.whatsappNumber}
                onChange={(e) => handleInputChange("whatsappNumber", e.target.value)}
                required
                data-testid="input-whatsapp-number"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={formData.agreesToTerms}
                onCheckedChange={(checked) => handleInputChange("agreesToTerms", checked === true)}
                data-testid="checkbox-terms"
              />
              <Label htmlFor="terms" className="text-sm">
                I know this is for guidance, not medical advice
              </Label>
            </div>

            <Button 
              type="submit" 
              className="w-full text-lg py-6 hover-elevate"
              data-testid="button-proceed-to-pay"
            >
              Proceed to Pay {price}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}