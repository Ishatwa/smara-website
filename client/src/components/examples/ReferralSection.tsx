import ReferralSection from '../ReferralSection';

export default function ReferralSectionExample() {
  return (
    <div className="p-6 max-w-md">
      <ReferralSection 
        onGetReferralLink={() => console.log('Get referral link clicked!')} 
      />
    </div>
  );
}