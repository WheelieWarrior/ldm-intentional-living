'use client';
import { PlaceholderPage } from '@/components/placeholder-page';
import { useParams } from 'next/navigation';

export default function ReviewPage() {
  const params = useParams();
  const cadence = params.cadence as string;
  const title = cadence ? cadence.charAt(0).toUpperCase() + cadence.slice(1) : '';

  return (
    <PlaceholderPage
      title={`${title} Review`}
      description={`This is the page for your ${cadence.toLowerCase()} review. Journal, track objectives, and plan ahead.`}
    />
  );
}
