import type { Metadata } from 'next';
import ContactUsView from '@/components/views/ContactUsView';

export const metadata: Metadata = {
  title: 'Contact Us - Joyland Travel & Tours',
  description:
    'Contact Joyland Travel & Tours (DTS Licence No. 6185) at Balad Trade Center-II, Bahadurabad, Karachi, or reach us via 0334-3761321 and joylandtravel@gmail.com.',
};

export default function ContactUsPage() {
  return <ContactUsView />;
}
