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
  question1: string;
  question2: string;
  question3: string;
  whatsappNumber: string;
  agreesToTerms: boolean;
}

export default function BookingForm({ serviceType, price, onSubmit, onBack }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: "",
    dateOfBirth: "",
    birthTime: "",
    birthPlace: "",
    question1: "",
    question2: "",
    question3: "",
    whatsappNumber: "",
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
                <p className="text-sm text-muted-foreground">
                  Not sure of exact time? Use our{" "}
                  <a 
                    href="https://astro-app.net/rectification.php?lang=en&appSize=0" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline font-medium"
                    data-testid="link-time-rectification"
                  >
                    Time Rectification Tool →
                  </a>
                </p>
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

            <div className="space-y-4">
              <Label className="text-base font-medium">Your 3 Questions</Label>
              
              <div className="space-y-2">
                <Label htmlFor="question1">Question 1</Label>
                <Textarea
                  id="question1"
                  placeholder="Spill your first question here 👇"
                  value={formData.question1}
                  onChange={(e) => handleInputChange("question1", e.target.value)}
                  required
                  className="min-h-20"
                  data-testid="input-question-1"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="question2">Question 2</Label>
                <Textarea
                  id="question2"
                  placeholder="Your second question..."
                  value={formData.question2}
                  onChange={(e) => handleInputChange("question2", e.target.value)}
                  required
                  className="min-h-20"
                  data-testid="input-question-2"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="question3">Question 3</Label>
                <Textarea
                  id="question3"
                  placeholder="And your third question..."
                  value={formData.question3}
                  onChange={(e) => handleInputChange("question3", e.target.value)}
                  required
                  className="min-h-20"
                  data-testid="input-question-3"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="whatsappNumber">WhatsApp Number</Label>
              <Input
                id="whatsappNumber"
                placeholder="Enter your WhatsApp number"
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