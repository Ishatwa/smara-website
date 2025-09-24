import ConfirmationScreen from '../ConfirmationScreen';

export default function ConfirmationScreenExample() {
  return (
    <ConfirmationScreen 
      onHome={() => console.log('Back to home clicked!')} 
    />
  );
}