import ServicesSection from '../ServicesSection';

export default function ServicesSectionExample() {
  return (
    <ServicesSection 
      onBookService={(serviceType) => console.log(`Service booked: ${serviceType}`)} 
    />
  );
}