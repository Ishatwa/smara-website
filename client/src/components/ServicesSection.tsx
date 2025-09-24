import ServiceCard from "./ServiceCard";

interface ServicesSectionProps {
  onBookService: (serviceType: string) => void;
}

export default function ServicesSection({ onBookService }: ServicesSectionProps) {
  const services = [
    {
      title: "Quick Astro Call",
      price: "₹49",
      duration: "15-min call",
      description: "For your top questions",
      charityNote: "Part of this goes towards feeding stray animals & people in need",
      buttonText: "Book Now",
      isPopular: true,
      serviceType: "quick-call"
    },
    {
      title: "Weekly Predictions",
      price: "₹199/month",
      duration: "Personal weekly horoscope",
      description: "On WhatsApp",
      charityNote: "Your money helps feed community animals",
      buttonText: "Subscribe",
      serviceType: "weekly-predictions"
    },
    {
      title: "Just Talk Session",
      price: "₹29",
      duration: "15 mins",
      description: "Need to vent? Talk it out",
      charityNote: "Includes contribution to animal welfare",
      buttonText: "Let's Talk",
      serviceType: "talk-session"
    }
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            data-testid="text-services-title"
          >
            Pick your vibe
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              {...service}
              onBook={() => onBookService(service.serviceType)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}