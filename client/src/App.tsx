import { useState, useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import LoadingScreen from "@/components/LoadingScreen";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import BookingForm, { BookingFormData } from "@/components/BookingForm";
import ConfirmationScreen from "@/components/ConfirmationScreen";
import ReferralShareScreen from "@/components/ReferralShareScreen";

type AppState = "loading" | "home" | "services" | "booking" | "confirmation" | "referral-share";

function App() {
  const [currentState, setCurrentState] = useState<AppState>("loading");
  const [selectedService, setSelectedService] = useState<{
    type: string;
    title: string;
    price: string;
    referralPrice: string;
  } | null>(null);

  const serviceMap = {
    "quick-call": { title: "Quick Astro Call", price: "₹49", referralPrice: "₹39" },
    "weekly-predictions": { title: "Weekly Predictions", price: "₹199/month", referralPrice: "₹159/month" },
    "talk-session": { title: "Just Talk Session", price: "₹29", referralPrice: "₹23" }
  };

  const handleLoadingComplete = () => {
    setCurrentState("home");
  };

  const handleExploreServices = () => {
    setCurrentState("services");
  };

  const handleBookService = (serviceType: string) => {
    const service = serviceMap[serviceType as keyof typeof serviceMap];
    if (service) {
      setSelectedService({
        type: serviceType,
        title: service.title,
        price: service.price,
        referralPrice: service.referralPrice
      });
      setCurrentState("booking");
    }
  };

  const handleBackToServices = () => {
    setCurrentState("services");
  };

  const handleFormSubmit = (formData: BookingFormData) => {
    console.log('Booking submitted:', formData, selectedService);
    // TODO: Add real payment processing here
    setCurrentState("referral-share");
  };

  const handleGetReferralLink = () => {
    console.log('Generate referral link clicked');
    // TODO: Implement referral link generation
    alert('Referral link generation coming soon! 🚀');
  };

  const handleReferralShareContinue = () => {
    setCurrentState("confirmation");
  };

  const handleBackToHome = () => {
    setCurrentState("home");
    setSelectedService(null);
  };

  const renderContent = () => {
    switch (currentState) {
      case "loading":
        return <LoadingScreen onComplete={handleLoadingComplete} />;
      case "home":
        return <HeroSection onExploreServices={handleExploreServices} />;
      case "services":
        return <ServicesSection onBookService={handleBookService} onGetReferralLink={handleGetReferralLink} />;
      case "booking":
        return selectedService ? (
          <BookingForm
            serviceType={selectedService.title}
            price={selectedService.price}
            referralPrice={selectedService.referralPrice}
            onSubmit={handleFormSubmit}
            onBack={handleBackToServices}
          />
        ) : null;
      case "referral-share":
        return <ReferralShareScreen onContinue={handleReferralShareContinue} />;
      case "confirmation":
        return <ConfirmationScreen onHome={handleBackToHome} />;
      default:
        return <HeroSection onExploreServices={handleExploreServices} />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <div className="min-h-screen bg-background text-foreground">
            {currentState !== "loading" && (
              <div className="fixed top-4 right-4 z-40">
                <ThemeToggle />
              </div>
            )}
            {renderContent()}
          </div>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
