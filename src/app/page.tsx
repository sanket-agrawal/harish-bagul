'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CatalogGrid from '@/components/CatalogGrid';
import SpecModal from '@/components/SpecModal';
import VideoShowcase from '@/components/VideoShowcase';
import InquiryForm from '@/components/InquiryForm';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import Toast, { ToastData } from '@/components/ui/Toast';
import { MachineryItem } from '@/lib/types';

export default function Home() {
    const [selectedSpecItem, setSelectedSpecItem] = useState<MachineryItem | null>(null);
    const [prefilledMachineModel, setPrefilledMachineModel] = useState<string>('');
    const [toast, setToast] = useState<ToastData | null>(null);

    const showToast = (title: string, description: string, type: 'success' | 'download' | 'info' = 'success') => {
        const id = 'toast-' + Date.now();
        setToast({ id, title, description, type });
        setTimeout(() => {
            setToast(null);
        }, 5000);
    };

    const handleSelectForQuote = (modelName: string) => {
        setPrefilledMachineModel(modelName);
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <main className="min-h-screen flex flex-col bg-slate-50 text-slate-900 relative">
            <Navbar onSelectMachineForQuote={handleSelectForQuote} />

            <Hero />

            <CatalogGrid
                onOpenSpecModal={(item) => setSelectedSpecItem(item)}
                onSelectForQuote={handleSelectForQuote}
            />

            <VideoShowcase />

            <InquiryForm
                prefilledMachineModel={prefilledMachineModel}
                onShowToast={showToast}
            />

            <Testimonials />

            <Footer />

            {/* Spec Drawer Modal */}
            <SpecModal
                item={selectedSpecItem}
                onClose={() => setSelectedSpecItem(null)}
                onSelectForQuote={handleSelectForQuote}
                onShowToast={showToast}
            />

            {/* Floating Contact Widget (WhatsApp & Direct Phone Call) */}
            <FloatingActions />

            {/* Shadcn UI Toast Component */}
            <Toast toast={toast} onClose={() => setToast(null)} />
        </main>
    );
}
