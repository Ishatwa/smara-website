import ServicesSection from '../ServicesSection';

export default function ServicesSectionExample() {
  return (
    <ServicesSection 
      onBookService={(serviceType) => console.log(`Service booked: ${serviceType}`)} 
      onGetReferralLink={() => console.log('Get referral link clicked!')}
    />
  );
}