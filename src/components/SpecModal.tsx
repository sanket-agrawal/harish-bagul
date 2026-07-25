'use client';

import React from 'react';
import Image from 'next/image';
import { X, CheckCircle2, Send, Download, FileText } from 'lucide-react';
import { MachineryItem } from '@/lib/types';

interface SpecModalProps {
    item: MachineryItem | null;
    onClose: () => void;
    onSelectForQuote: (modelName: string) => void;
    onShowToast?: (title: string, description: string, type?: 'success' | 'download' | 'info') => void;
}

export default function SpecModal({ item, onClose, onSelectForQuote, onShowToast }: SpecModalProps) {
    if (!item) return null;

    const handleDownloadBrochure = () => {
        const link = document.createElement('a');
        link.href = item.pdfBrochure || '/assets/docs/Apollo Inffratech Group Profile.pdf';
        link.download = `${item.name.replace(/\s+/g, '_')}_Brochure.pdf`;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        if (onShowToast) {
            onShowToast(
                'Downloading Technical Brochure',
                `Official PDF Brochure for ${item.name} is downloading.`,
                'download'
            );
        }
    };

    return (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
            <div className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl my-auto text-slate-900">
                
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 z-10 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-600 hover:text-slate-900 transition-colors"
                    aria-label="Close Specs Modal"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Top Title Bar */}
                <div className="border-b border-slate-200 pb-4 mb-6 pr-10">
                    <span className="text-amber-600 text-xs font-extrabold uppercase tracking-widest block mb-1">
                        {item.brand} • Technical Spec Sheet
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                        {item.name}
                    </h2>
                </div>

                {/* Top Grid: Image + Quick Info */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8 items-start">
                    
                    {/* Left: Image */}
                    <div className="md:col-span-5 relative h-64 sm:h-72 w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-xs">
                        <Image
                            src={item.mainImage}
                            alt={item.name}
                            fill
                            className="object-cover"
                            priority
                        />
                        <span
                            className={`absolute top-3 left-3 z-10 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full border shadow-xs ${
                                item.badgeColor === 'green'
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                                    : 'bg-amber-50 text-amber-800 border-amber-300'
                            }`}
                        >
                            {item.status}
                        </span>
                    </div>

                    {/* Right: Overview & CTA */}
                    <div className="md:col-span-7 flex flex-col justify-between h-full">
                        <div>
                            <h3 className="text-base font-bold text-slate-900 mb-2">{item.type}</h3>
                            <p className="text-xs text-slate-600 leading-relaxed mb-4">{item.description}</p>
                            
                            {/* Summary Pills */}
                            <div className="grid grid-cols-3 gap-2 bg-slate-50 border border-slate-200 p-3 rounded-lg text-center mb-6">
                                <div>
                                    <div className="text-xs font-bold text-slate-900">{item.tonnageLabel}</div>
                                    <div className="text-[10px] text-slate-500 font-medium">Yield / Cap</div>
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-slate-900 truncate px-1">{item.enginePower}</div>
                                    <div className="text-[10px] text-slate-500 font-medium">Power</div>
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-slate-900 truncate px-1">{item.bucketCapacity}</div>
                                    <div className="text-[10px] text-slate-500 font-medium font-mono">Mixer / Shovel</div>
                                </div>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                            <button
                                onClick={() => {
                                    onClose();
                                    onSelectForQuote(item.name);
                                }}
                                className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-md shadow-amber-500/20 transition-all hover:scale-[1.01]"
                            >
                                <Send className="w-4 h-4" />
                                <span>Request Quote</span>
                            </button>

                            <button
                                onClick={handleDownloadBrochure}
                                className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-xs transition-colors"
                            >
                                <Download className="w-4 h-4 text-amber-600" />
                                <span>Download Brochure</span>
                            </button>
                        </div>
                    </div>

                </div>

                {/* Key Features */}
                <div className="mb-8 bg-slate-50 border border-slate-200 rounded-xl p-5">
                    <h4 className="text-xs font-extrabold text-amber-700 uppercase tracking-widest mb-3">Key Performance Features</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {item.features.map((f, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                <span className="leading-snug">{f}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Technical Specifications Table */}
                <div>
                    <h4 className="text-xs font-extrabold text-amber-700 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        <span>Full Technical Specifications</span>
                    </h4>
                    <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-100 text-slate-900 font-bold border-b border-slate-200">
                                <tr>
                                    <th className="p-3.5 w-1/2">Specification Property</th>
                                    <th className="p-3.5 w-1/2">Value / Capacity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 text-slate-700">
                                {Object.entries(item.specs).map(([key, val]) => (
                                    <tr key={key} className="hover:bg-slate-50 transition-colors">
                                        <td className="p-3.5 font-semibold text-slate-900">{key}</td>
                                        <td className="p-3.5">{val}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
}
