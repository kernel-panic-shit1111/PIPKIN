import type { Metadata } from 'next';
import { CommunicationBoard } from '@/components/communication/CommunicationBoard';

export const metadata: Metadata = {
  title: 'Communication Board',
};

export default function CommunicationPage() {
  return <CommunicationBoard />;
}
