'use client';

import React from 'react';
import { Star, ShieldCheck } from 'lucide-react';
import { TESTIMONIALS_DATA } from '@/lib/catalog-data';

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-20 bg-white text-slate-900 border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="text-amber-600 text-xs font-extrabold uppercase tracking-widest block mb-2">
                        Verified Client Reviews
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
                        Trusted by Infrastructure Leaders
                    </h2>
                    <p className="text-slate-600 text-sm">
                        Feedback from corporate project directors, highway contractors, and RMC plant suppliers.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TESTIMONIALS_DATA.map((t) => (
                        <div
                            key={t.id}
                            className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-amber-400 transition-all hover:shadow-md"
                        >
                            <div>
                                {/* Rating Stars */}
                                <div className="flex items-center gap-1 text-amber-500 mb-4">
                                    {[...Array(t.rating)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-amber-500" />
                                    ))}
                                </div>

                                <p className="text-xs text-slate-700 italic leading-relaxed mb-6">
                                    &ldquo;{t.quote}&rdquo;
                                </p>
                            </div>

                            <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                                <div className="w-10 h-10 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center font-bold text-amber-800 text-sm">
                                    {t.clientName.split(' ').map((n) => n[0]).join('')}
                                </div>

                                <div>
                                    <strong className="block text-xs font-bold text-slate-900 flex items-center gap-1">
                                        <span>{t.clientName}</span>
                                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 inline" />
                                    </strong>
                                    <span className="text-[11px] text-slate-500 block">{t.designation}, {t.company}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
