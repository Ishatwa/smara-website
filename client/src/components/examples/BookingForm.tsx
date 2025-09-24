import BookingForm from '../BookingForm';

export default function BookingFormExample() {
  return (
    <BookingForm
      serviceType="Quick Astro Call"
      price="₹49"
      referralPrice="₹39"
      onSubmit={(formData) => console.log('Form submitted:', formData)}
      onBack={() => console.log('Back to services')}
    />
  );
}