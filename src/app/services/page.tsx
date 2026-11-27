import type { Metadata } from 'next';
import ServicesView from '@/components/views/ServicesView';

export const metadata: Metadata = {
  title: 'Services - Joyland Travel & Tours',
  description:
    'Joyland Travel & Tours provides customised, value-driven travel solutions covering flights, hotels, logistics, and expert support.',
};

export default function ServicesPage() {
  return <ServicesView />;
}
