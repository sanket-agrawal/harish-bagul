'use client';

import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Play, ArrowRight, Truck } from 'lucide-react';
import { CLIENT_INFO } from '@/lib/catalog-data';

export default function Hero() {
    return (
        <section className="relative pt-16 pb-20 overflow-hidden bg-gradient-to-b from-slate-100 via-white to-slate-50 text-slate-900 border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                
                {/* Left Content */}
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider mb-6 shadow-xs">
                        <ShieldCheck className="w-4 h-4 text-amber-600" />
                        <span>{CLIENT_INFO.groupBrand} • Direct Sales by {CLIENT_INFO.ownerName}</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-900 mb-6">
                        Concrete Construction & <br />
                        <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-orange-600 bg-clip-text text-transparent">
                            Self-Loading Mixer
                        </span> Solutions
                    </h1>

                    <p className="text-slate-600 text-lg mb-8 max-w-xl leading-relaxed font-normal">
                        Official digital equipment catalog for Apollo Carmix Self-Loading Mobile Concrete Mixers (Italy JV), RMC Concrete Batching Plants (30–120 m³/hr), Fixed & Slip-Form Road Pavers, and Precast Drainage Systems.
                    </p>

                    <div className="flex flex-wrap items-center gap-4 mb-12">
                        <a
                            href="#catalog"
                            className="flex items-center gap-2 px-6 py-3.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-amber-500/25 transition-all hover:-translate-y-0.5"
                        >
                            <span>Explore Range</span>
                            <ArrowRight className="w-4 h-4" />
                        </a>

                        <a
                            href="#videos"
                            className="flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-sm shadow-xs transition-all"
                        >
                            <Play className="w-4 h-4 text-amber-600 fill-amber-600" />
                            <span>Watch Carmix & Batching Demos</span>
                        </a>
                    </div>

                    {/* Stats Bar */}
                    <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200">
                        <div>
                            <div className="text-2xl sm:text-3xl font-black text-slate-900">40+ Acres</div>
                            <div className="text-xs font-semibold text-slate-500">R&D & Manufacturing Yard</div>
                        </div>
                        <div>
                            <div className="text-2xl sm:text-3xl font-black text-slate-900">270° Swivel</div>
                            <div className="text-xs font-semibold text-slate-500">Carmix All-Sides Discharge</div>
                        </div>
                        <div>
                            <div className="text-2xl sm:text-3xl font-black text-slate-900">120 m³/hr</div>
                            <div className="text-xs font-semibold text-slate-500">Max Batch Plant Capacity</div>
                        </div>
                    </div>
                </div>

                {/* Right Visual Image */}
                <div className="relative">
                    <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-2xl bg-white group">
                        <Image
                            src="/assets/images/carmix-46fx.jpg"
                            alt="Apollo Carmix 46FX Mobile Concrete Mixer"
                            width={700}
                            height={450}
                            className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
                    </div>

                    {/* Floating Equipment Pill */}
                    <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md border border-slate-200 rounded-xl p-4 flex items-center gap-4 shadow-xl hidden sm:flex">
                        <div className="w-12 h-12 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                            <Truck className="w-6 h-6" />
                        </div>
                        <div>
                            <strong className="block text-slate-900 text-sm font-bold">Apollo Carmix 46FX</strong>
                            <span className="text-xs text-slate-500">4.6 m³ Batch Yield | Reversible Driving Seat</span>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
