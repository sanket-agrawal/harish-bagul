'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Search, Eye, Send, ArrowUpDown } from 'lucide-react';
import { MACHINERY_CATALOG } from '@/lib/catalog-data';
import { CategoryType, MachineryItem } from '@/lib/types';

interface CatalogGridProps {
    onOpenSpecModal: (item: MachineryItem) => void;
    onSelectForQuote: (modelName: string) => void;
}

export default function CatalogGrid({ onOpenSpecModal, onSelectForQuote }: CatalogGridProps) {
    const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState<'default' | 'tonnage-desc' | 'tonnage-asc'>('default');

    const categories: { id: CategoryType; label: string }[] = [
        { id: 'all', label: 'All Equipment' },
        { id: 'carmix-mixers', label: 'Apollo Carmix Mixers' },
        { id: 'batching-plants', label: 'RMC Batching Plants' },
        { id: 'road-pavers', label: 'Concrete Road Pavers' },
        { id: 'precast-equipment', label: 'Precast & Block Plants' }
    ];

    const filteredItems = MACHINERY_CATALOG.filter((item) => {
        const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
        const matchesSearch =
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.type.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    }).sort((a, b) => {
        if (sortBy === 'tonnage-desc') return b.tonnage - a.tonnage;
        if (sortBy === 'tonnage-asc') return a.tonnage - b.tonnage;
        return 0;
    });

    return (
        <section id="catalog" className="py-20 bg-slate-50 text-slate-900 border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <span className="text-amber-600 text-xs font-extrabold uppercase tracking-widest block mb-2">
                        Official Apollo Inffratech & Carmix Lineup
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
                        Heavy Concrete Equipment Catalog
                    </h2>
                    <p className="text-slate-600 text-sm leading-relaxed">
                        Filter by category, search specific model designations, or view complete technical specifications for self-loading mixers, RMC plants, and road pavers.
                    </p>
                </div>

                {/* Filter Controls Bar */}
                <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 mb-10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
                    
                    {/* Category Filter Chips */}
                    <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                                    selectedCategory === cat.id
                                        ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                                }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    {/* Search & Sort Controls */}
                    <div className="flex items-center gap-3 w-full md:w-auto">
                        {/* Search Input */}
                        <div className="relative flex-1 md:w-64">
                            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search Carmix 45FX, ATP 60..."
                                className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-xl pl-9 pr-3 py-2.5 outline-none focus:border-amber-500 transition-colors placeholder:text-slate-400"
                            />
                        </div>

                        {/* Sort Dropdown */}
                        <div className="relative">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value as any)}
                                className="bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-xl px-3 py-2.5 outline-none focus:border-amber-500 transition-colors cursor-pointer appearance-none pr-8"
                            >
                                <option value="default">Sort: Default</option>
                                <option value="tonnage-desc">Capacity: High to Low</option>
                                <option value="tonnage-asc">Capacity: Low to High</option>
                            </select>
                            <ArrowUpDown className="w-3.5 h-3.5 absolute right-2.5 top-3 text-slate-500 pointer-events-none" />
                        </div>
                    </div>

                </div>

                {/* Machinery Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredItems.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-amber-400 transition-all hover:shadow-xl group flex flex-col justify-between"
                        >
                            <div>
                                {/* Thumbnail Image Container */}
                                <div className="relative h-56 w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                                    <Image
                                        src={item.mainImage}
                                        alt={item.name}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    
                                    {/* Status Badge */}
                                    <span
                                        className={`absolute top-3 left-3 z-10 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full border shadow-xs ${
                                            item.badgeColor === 'green'
                                                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                                                : 'bg-amber-50 text-amber-800 border-amber-300'
                                        }`}
                                    >
                                        {item.status}
                                    </span>

                                    {/* Capacity Badge */}
                                    <span className="absolute top-3 right-3 z-10 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white border border-slate-700 shadow-xs">
                                        {item.tonnageLabel}
                                    </span>
                                </div>

                                {/* Content Details */}
                                <div className="p-6">
                                    <span className="text-amber-700 font-bold text-[11px] uppercase tracking-wider block mb-1">
                                        {item.brand}
                                    </span>

                                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-amber-600 transition-colors line-clamp-2">
                                        {item.name}
                                    </h3>

                                    <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-3">
                                        {item.tagline}
                                    </p>

                                    {/* Key Spec Grid */}
                                    <div className="grid grid-cols-2 gap-2 bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-700 mb-4">
                                        <div>
                                            <span className="text-[10px] text-slate-500 uppercase block font-semibold">Engine / Power</span>
                                            <strong className="text-slate-900 font-bold text-[11px] truncate block">{item.enginePower}</strong>
                                        </div>
                                        <div>
                                            <span className="text-[10px] text-slate-500 uppercase block font-semibold">Capacity</span>
                                            <strong className="text-slate-900 font-bold text-[11px] truncate block">{item.bucketCapacity}</strong>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Card Footer Action Buttons */}
                            <div className="px-6 pb-6 pt-0 grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => onOpenSpecModal(item)}
                                    className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-xs transition-colors"
                                >
                                    <Eye className="w-3.5 h-3.5 text-amber-600" />
                                    <span>Specs Sheet</span>
                                </button>

                                <button
                                    onClick={() => onSelectForQuote(item.name)}
                                    className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs uppercase tracking-wider shadow-sm shadow-amber-500/20 transition-colors"
                                >
                                    <Send className="w-3.5 h-3.5" />
                                    <span>Get Quote</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
