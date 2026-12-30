import DonationDetailClient from './DonationDetailClient';

export function generateStaticParams() {
  return [{ id: 'placeholder' }];
}

export default function Page() {
  return <DonationDetailClient />;
}