export type CategoryType = 'all' | 'carmix-mixers' | 'batching-plants' | 'road-pavers' | 'precast-equipment';

export interface MachinerySpecs {
    [key: string]: string;
}

export interface MachineryItem {
    id: string;
    name: string;
    brand: string;
    category: 'carmix-mixers' | 'batching-plants' | 'road-pavers' | 'precast-equipment';
    categoryLabel: string;
    type: string;
    tagline: string;
    tonnage: number;
    tonnageLabel: string;
    enginePower: string;
    bucketCapacity: string;
    fuelType: string;
    status: 'In Stock' | 'Available On Order';
    badgeColor: 'green' | 'amber';
    mainImage: string;
    pdfBrochure: string;
    gallery: string[];
    youtubeVideoId: string;
    youtubeTitle: string;
    specs: MachinerySpecs;
    features: string[];
    description: string;
}

export interface InquiryRecord {
    id: string;
    submissionDate: string;
    monthTab: string;
    machineModel: string;
    name: string;
    company: string;
    email: string;
    phone: string;
    location: string;
    details: string;
    status: string;
}

export interface TestimonialItem {
    id: number;
    quote: string;
    clientName: string;
    designation: string;
    company: string;
    rating: number;
    location: string;
    verified: boolean;
}

export interface VideoShowcaseItem {
    id: string;
    youtubeId: string;
    title: string;
    category: string;
    duration: string;
    thumbnail: string;
    description: string;
}

export interface SheetsStatus {
    configured: boolean;
    spreadsheetId: string;
    serviceAccountEmail: string;
    error: string | null;
}
