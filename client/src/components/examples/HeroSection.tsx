import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <HeroSection 
      onExploreServices={() => console.log('Explore services clicked!')} 
    />
  );
}