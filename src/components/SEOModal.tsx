'use client';

import React from 'react';
import { X, Search } from 'lucide-react';

interface SEOModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SEOModal({ isOpen, onClose }: SEOModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto text-slate-900">
            <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl my-8">
                
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-600 hover:text-slate-900 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                <h3 className="text-xl font-bold text-amber-700 flex items-center gap-2 mb-3">
                    <Search className="w-5 h-5" />
                    <span>SEO & Schema.org Inspection</span>
                </h3>

                <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                    This web application contains pre-configured Schema.org JSON-LD structured data to maximize Google Search rich snippet rankings and local business search visibility for Harish Bagul & Apollo Inffratech.
                </p>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-xs text-emerald-400 overflow-x-auto">
                    <pre>{`{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Apollo Inffratech & Carmix Heavy Equipment - Harish Bagul",
  "image": "/assets/images/loader.png",
  "description": "Concrete construction equipment digital catalog & sales",
  "telephone": "+91-9099071618",
  "email": "info@apolloinffratech.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Ahmedabad-Mehsana State Highway",
    "addressLocality": "Mehsana",
    "addressRegion": "Gujarat"
  }
}`}</pre>
                </div>

            </div>
        </div>
    );
}
