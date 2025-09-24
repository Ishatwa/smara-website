import ServiceCard from '../ServiceCard';

export default function ServiceCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <ServiceCard
        title="Quick Astro Call"
        price="₹49"
        duration="15-min call"
        description="For your top questions"
        charityNote="Part of this goes towards feeding stray animals & people in need"
        buttonText="Book Now"
        onBook={() => console.log('Quick Astro Call booked!')}
        isPopular={true}
      />
    </div>
  );
}