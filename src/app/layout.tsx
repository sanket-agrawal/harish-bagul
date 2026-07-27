import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
    title: 'Rambo Equipments & Apollo Concrete Solutions | Harish Bhikan Bagul Sales',
    description:
        'Official digital machinery catalog for Rambo Equipments & Apollo Concrete Solutions (Carmix Mixers, Batching Plants, Road Pavers) led by Harish Bhikan Bagul.',
    keywords: [
        'Rambo Equipments',
        'Apollo Concrete Solutions',
        'Harish Bhikan Bagul',
        'Apollo Inffratech',
        'Apollo Carmix',
        'Carmix 23FX',
        'Carmix 30FX',
        'Carmix 46FX',
        'Self Loading Concrete Mixer',
        'Concrete Batching Plant ATP 60',
        'Road Pavers',
        'Precast Pipe Machines'
    ],
    openGraph: {
        title: 'Rambo Equipments & Apollo Concrete Solutions Catalog',
        description:
            'Explore high-productivity Apollo Carmix self-loading mixers, RMC batching plants, road pavers, and precast infrastructure systems represented by Rambo Equipments.',
        images: ['/assets/images/carmix-23fx.jpg'],
        type: 'website'
    }
};

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: 'Rambo Equipments Pvt. Ltd. & Apollo Concrete Solutions - Harish Bhikan Bagul',
        image: '/assets/images/carmix-23fx.jpg',
        description:
            'Concrete construction equipment, Apollo Carmix self-loading mobile mixers, RMC batching plants, and road paving machinery digital catalog.',
        telephone: '+91-9168360417',
        email: 'harishbagul79496@gmail.com',
        address: {
            '@type': 'PostalAddress',
            streetAddress: 'Row House No. 101 & 102, Sr. No. 54, Dawat Hotel Lane, Near Nikhil Garden, Opp. Sudarshan Enclave Co-op. Hsg. Soc., Vadgaon Budruk',
            addressLocality: 'Pune',
            addressRegion: 'Maharashtra',
            postalCode: '411041',
            addressCountry: 'IN'
        }
    };

    return (
        <html lang="en" className="light scroll-smooth">
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </head>
            <body className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-amber-500 selection:text-white">
                {children}
            </body>
        </html>
    );
}
