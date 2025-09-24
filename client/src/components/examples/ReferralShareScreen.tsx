import ReferralShareScreen from '../ReferralShareScreen';

export default function ReferralShareScreenExample() {
  return (
    <ReferralShareScreen 
      onContinue={() => console.log('Continue clicked!')} 
    />
  );
}