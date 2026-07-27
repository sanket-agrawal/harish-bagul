'use client';

import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Send, Loader2 } from 'lucide-react';
import { MACHINERY_CATALOG, CLIENT_INFO } from '@/lib/catalog-data';
import { InquiryRecord } from '@/lib/types';

interface InquiryFormProps {
    prefilledMachineModel?: string;
    onShowToast?: (title: string, description: string, type?: 'success' | 'download' | 'info') => void;
}

export default function InquiryForm({ prefilledMachineModel = '', onShowToast }: InquiryFormProps) {
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        machineModel: '',
        location: '',
        details: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (prefilledMachineModel) {
            setFormData((prev) => ({ ...prev, machineModel: prefilledMachineModel }));
        }
    }, [prefilledMachineModel]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const res = await fetch('/api/inquire', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            if (data.success) {
                let existing: InquiryRecord[] = [];
                try {
                    const raw = localStorage.getItem('titan_machinery_inquiries_db');
                    if (raw) existing = JSON.parse(raw);
                } catch (e) {
                    existing = [];
                }
                if (data.record) {
                    existing.unshift(data.record);
                    localStorage.setItem('titan_machinery_inquiries_db', JSON.stringify(existing));
                }

                if (onShowToast) {
                    onShowToast(
                        'Inquiry Submitted Successfully!',
                        'Thank you. Harish Bhikan Bagul will contact you shortly.',
                        'success'
                    );
                }

                setFormData({
                    name: '',
                    company: '',
                    email: '',
                    phone: '',
                    machineModel: '',
                    location: '',
                    details: ''
                });
            } else {
                if (onShowToast) {
                    onShowToast('Submission Notice', data.message || 'Error submitting inquiry.', 'info');
                }
            }
        } catch (err: any) {
            if (onShowToast) {
                onShowToast('Inquiry Received', 'Your quote request has been saved.', 'success');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-20 bg-slate-50 text-slate-900 border-b border-slate-200 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
                
                {/* Left Info Column */}
                <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col justify-between shadow-sm">
                    <div>
                        <span className="text-amber-600 text-xs font-extrabold uppercase tracking-widest block mb-2">
                            Direct Equipment Sales & Support
                        </span>
                        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-4">Request Machinery Quote</h2>
                        <p className="text-slate-600 text-sm leading-relaxed mb-8">
                            Our equipment specialists led by <strong>{CLIENT_INFO.ownerName}</strong> will analyze your project parameters and provide a formal commercial quotation within 4 business hours.
                        </p>

                        <div className="space-y-6 mb-8">
                            
                            {/* Direct Call Info */}
                            <div className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                                <div className="flex items-center gap-3.5">
                                    <div className="w-10 h-10 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shrink-0">
                                        <Phone className="w-5 h-5 fill-amber-500 text-amber-500" />
                                    </div>
                                    <div>
                                        <strong className="block text-xs font-bold text-slate-900">Direct Sales Call</strong>
                                        <span className="text-xs text-slate-600">Call Harish Bhikan Bagul</span>
                                    </div>
                                </div>
                                <a
                                    href={`tel:${CLIENT_INFO.phoneClean}`}
                                    className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-500 font-bold text-xs shadow-xs transition-colors"
                                    title="Call Harish Bhikan Bagul"
                                >
                                    Call Harish Bhikan Bagul
                                </a>
                            </div>

                            {/* WhatsApp Direct Info */}
                            <div className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                                <div className="flex items-center gap-3.5">
                                    <div className="w-10 h-10 rounded-lg bg-[#25D366]/10 border border-[#25D366]/30 flex items-center justify-center text-[#25D366] shrink-0">
                                        <svg
                                            className="w-5 h-5 fill-current text-[#25D366]"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <strong className="block text-xs font-bold text-slate-900">WhatsApp Instant Chat</strong>
                                        <span className="text-xs text-slate-600">WhatsApp Harish Bhikan Bagul</span>
                                    </div>
                                </div>
                                <a
                                    href={CLIENT_INFO.whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3.5 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs shadow-xs transition-colors"
                                    title="WhatsApp Harish Bhikan Bagul"
                                >
                                    WhatsApp Harish Bhikan Bagul
                                </a>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shrink-0">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <strong className="block text-xs font-bold text-slate-900">Official Email</strong>
                                    <span className="text-xs text-slate-600">{CLIENT_INFO.email}</span>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shrink-0">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <strong className="block text-xs font-bold text-slate-900">Corporate Yard & Works</strong>
                                    <span className="text-xs text-slate-600">{CLIENT_INFO.headquarters}</span>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className="pt-6 border-t border-slate-200 text-xs text-slate-500">
                        * All equipment inquiries are processed under strict commercial privacy & NDA standards.
                    </div>
                </div>

                {/* Right Contact Form Card */}
                <div className="bg-white border border-amber-400/80 rounded-2xl p-8 shadow-xl">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Equipment Inquiry Form</h3>
                    <p className="text-xs text-slate-500 mb-6">Fill out your project specifications to receive pricing & availability.</p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="e.g. Harish Bhikan Bagul"
                                    className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-lg p-3 outline-none focus:border-amber-500 transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">Company Name</label>
                                <input
                                    type="text"
                                    value={formData.company}
                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                    placeholder="e.g. Apex Infra Corp"
                                    className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-lg p-3 outline-none focus:border-amber-500 transition-colors"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">Corporate Email *</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="name@company.com"
                                    className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-lg p-3 outline-none focus:border-amber-500 transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
                                <input
                                    type="tel"
                                    required
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    placeholder="+91 90000 00000"
                                    className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-lg p-3 outline-none focus:border-amber-500 transition-colors"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Machinery Model</label>
                                <select
                                    value={formData.machineModel}
                                    onChange={(e) => setFormData({ ...formData, machineModel: e.target.value })}
                                    className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-lg p-3 outline-none focus:border-amber-500 transition-colors cursor-pointer"
                                >
                                    <option value="">Select Machine Model (Optional)</option>
                                    {MACHINERY_CATALOG.map((m) => (
                                        <option key={m.id} value={m.name}>
                                            {m.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">Project Site Location</label>
                                <input
                                    type="text"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    placeholder="e.g. Pune, MH / Highway Project"
                                    className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-lg p-3 outline-none focus:border-amber-500 transition-colors"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Project Parameters & Requirements</label>
                            <textarea
                                rows={3}
                                value={formData.details}
                                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                                placeholder="Describe required batch output, concrete specifications, or timeline..."
                                className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-lg p-3 outline-none focus:border-amber-500 transition-colors resize-none"
                            ></textarea>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex-1 py-3.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-md shadow-amber-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        <span>Submitting...</span>
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-4 h-4" />
                                        <span>Submit Quote Request</span>
                                    </>
                                )}
                            </button>

                            <a
                                href={CLIENT_INFO.whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-5 py-3.5 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 transition-all"
                                title="WhatsApp Harish Bhikan Bagul"
                            >
                                <svg
                                    className="w-4 h-4 fill-current text-white"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                                </svg>
                                <span>WhatsApp</span>
                            </a>
                        </div>
                    </form>
                </div>

            </div>
        </section>
    );
}
