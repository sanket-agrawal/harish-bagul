import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
    title: 'Apollo Inffratech & Carmix Equipment | Harish Bagul Sales',
    description:
        'Official digital machinery catalog for Apollo Carmix Self-Loading Mobile Concrete Mixers, Concrete Batching Plants (30-120 m3/hr), Road Pavers, and Precast Culvert Plants led by Harish Bagul.',
    keywords: [
        'Apollo Inffratech',
        'Apollo Carmix',
        'Harish Bagul',
        'Carmix 45FX',
        'Self Loading Concrete Mixer',
        'Concrete Batching Plant ATP 60',
        'Road Pavers',
        'Precast Pipe Machines'
    ],
    openGraph: {
        title: 'Apollo Inffratech & Carmix Digital Machinery Catalog',
        description:
            'Explore high-productivity Apollo Carmix self-loading mixers, RMC batching plants, road pavers, and precast infrastructure systems.',
        images: ['/assets/images/loader.png'],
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
        name: 'Apollo Inffratech & Carmix Heavy Equipment - Harish Bagul',
        image: '/assets/images/loader.png',
        description:
            'Concrete construction equipment, Apollo Carmix self-loading mobile mixers, RMC batching plants, and road paving machinery digital catalog.',
        telephone: '+91-9168360417',
        email: 'info@apolloinffratech.com',
        address: {
            '@type': 'PostalAddress',
            streetAddress: 'Ahmedabad-Mehsana State Highway, Village: Rajpur',
            addressLocality: 'Mehsana',
            addressRegion: 'Gujarat',
            postalCode: '382715',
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
