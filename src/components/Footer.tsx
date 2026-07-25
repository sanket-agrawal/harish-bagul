'use client';

import React from 'react';
import { CLIENT_INFO } from '@/lib/catalog-data';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white border-t border-slate-800 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    
                    {/* Col 1 */}
                    <div className="md:col-span-1">
                        <a href="#" className="flex items-center gap-3 mb-4">
                            <div className="w-9 h-9 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center text-white font-black text-lg">
                                A
                            </div>
                            <span className="font-extrabold text-lg tracking-tight text-white">
                                APOLLO <span className="text-amber-500">INFFRATECH</span>
                            </span>
                        </a>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            Authorized concrete construction equipment digital catalog & direct sales led by <strong>{CLIENT_INFO.ownerName}</strong>. Joint ventures with Carmix (Italy), Zenith (Germany), and HawkeyePedershaab (USA).
                        </p>
                    </div>

                    {/* Col 2 */}
                    <div>
                        <h4 className="text-sm font-bold text-white mb-4">Product Lines</h4>
                        <ul className="space-y-2 text-xs text-slate-400">
                            <li><a href="#catalog" className="hover:text-amber-500 transition-colors">Apollo Carmix Mobile Mixers</a></li>
                            <li><a href="#catalog" className="hover:text-amber-500 transition-colors">RMC Concrete Batching Plants</a></li>
                            <li><a href="#catalog" className="hover:text-amber-500 transition-colors">Fixed & Slip-Form Road Pavers</a></li>
                            <li><a href="#catalog" className="hover:text-amber-500 transition-colors">Precast Pipe & Box Culvert Plants</a></li>
                            <li><a href="#catalog" className="hover:text-amber-500 transition-colors">Zenith Concrete Block Machines</a></li>
                        </ul>
                    </div>

                    {/* Col 3 */}
                    <div>
                        <h4 className="text-sm font-bold text-white mb-4">Corporate Info</h4>
                        <ul className="space-y-2 text-xs text-slate-400">
                            <li><a href="#hero" className="hover:text-amber-500 transition-colors">About Apollo Inffratech Group</a></li>
                            <li><a href="#videos" className="hover:text-amber-500 transition-colors">Machinery Operation Demos</a></li>
                            <li><a href="#testimonials" className="hover:text-amber-500 transition-colors">Client Ratings & Case Studies</a></li>
                            <li><a href="#contact" className="hover:text-amber-500 transition-colors">Request Formal Quotation</a></li>
                        </ul>
                    </div>

                    {/* Col 4 */}
                    <div>
                        <h4 className="text-sm font-bold text-white mb-4">Corporate Office & Sales</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            <strong>Sales Director: {CLIENT_INFO.ownerName}</strong><br />
                            {CLIENT_INFO.headquarters}<br />
                            Phone: {CLIENT_INFO.phone}<br />
                            Email: {CLIENT_INFO.email}<br />
                            Web: {CLIENT_INFO.website}
                        </p>
                    </div>

                </div>

                <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
                    <p>&copy; 2026 {CLIENT_INFO.groupBrand} & Harish Bagul. All rights reserved.</p>
                </div>

            </div>
        </footer>
    );
}
