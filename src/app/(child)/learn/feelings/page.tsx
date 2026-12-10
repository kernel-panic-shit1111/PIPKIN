import type { Metadata } from 'next';
import { FeelingsBoard } from '@/components/feelings/FeelingsBoard';

export const metadata: Metadata = {
  title: 'Feelings',
};

export default function FeelingsPage() {
  return <FeelingsBoard />;
}
