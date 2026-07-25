'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { Play, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { YOUTUBE_SHOWCASE } from '@/lib/catalog-data';
import { VideoShowcaseItem } from '@/lib/types';

export default function VideoShowcase() {
    const [activeVideo, setActiveVideo] = useState<VideoShowcaseItem | null>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [activeDot, setActiveDot] = useState(0);

    const handleScrollLeft = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: -380, behavior: 'smooth' });
        }
    };

    const handleScrollRight = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollBy({ left: 380, behavior: 'smooth' });
        }
    };

    const handleScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, clientWidth } = scrollContainerRef.current;
            const newIndex = Math.round(scrollLeft / clientWidth);
            setActiveDot(newIndex);
        }
    };

    return (
        <section id="videos" className="py-20 bg-white text-slate-900 border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                
                {/* Header & Controls */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <span className="text-amber-600 text-xs font-extrabold uppercase tracking-widest block mb-2">
                            Field Operations & Demos
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                            Machinery Video Gallery
                        </h2>
                        <p className="text-slate-600 text-sm mt-2">
                            Swipe through our heavy equipment operating on live infrastructure sites & quarry environments.
                        </p>
                    </div>

                    {/* Navigation Arrows for Swiping */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleScrollLeft}
                            aria-label="Previous Video"
                            className="w-11 h-11 rounded-full bg-slate-100 hover:bg-amber-500 hover:text-white text-slate-700 border border-slate-300 flex items-center justify-center shadow-xs transition-colors"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={handleScrollRight}
                            aria-label="Next Video"
                            className="w-11 h-11 rounded-full bg-slate-100 hover:bg-amber-500 hover:text-white text-slate-700 border border-slate-300 flex items-center justify-center shadow-xs transition-colors"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Swiping Carousel Container */}
                <div
                    ref={scrollContainerRef}
                    onScroll={handleScroll}
                    className="swiper-container gap-6 pb-4"
                >
                    {YOUTUBE_SHOWCASE.map((v) => (
                        <div
                            key={v.id}
                            className="swiper-slide w-[340px] sm:w-[400px] bg-slate-50 border border-slate-200 rounded-xl overflow-hidden group hover:border-amber-400 transition-all duration-300 hover:shadow-lg shadow-xs flex flex-col"
                        >
                            {/* Thumbnail + Play Overlay */}
                            <div
                                onClick={() => setActiveVideo(v)}
                                className="relative h-56 bg-slate-900 cursor-pointer overflow-hidden"
                            >
                                <Image
                                    src={v.thumbnail}
                                    alt={v.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />

                                <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                                    <div className="w-16 h-16 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-xl shadow-amber-500/40 group-hover:scale-110 transition-transform">
                                        <Play className="w-7 h-7 fill-white ml-1" />
                                    </div>
                                </div>

                                <span className="absolute bottom-3 right-3 bg-black/80 text-white text-[11px] font-bold px-2 py-0.5 rounded">
                                    {v.duration}
                                </span>
                            </div>

                            {/* Info */}
                            <div className="p-5 flex flex-col flex-1 bg-white">
                                <span className="inline-block bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full mb-2 w-fit">
                                    {v.category}
                                </span>
                                <h4 className="text-base font-bold text-slate-900 mb-2 group-hover:text-amber-600 transition-colors">
                                    {v.title}
                                </h4>
                                <p className="text-xs text-slate-600 leading-relaxed">{v.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination Indicator Dots */}
                <div className="flex items-center justify-center gap-2 mt-6">
                    {YOUTUBE_SHOWCASE.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => {
                                if (scrollContainerRef.current) {
                                    scrollContainerRef.current.scrollTo({
                                        left: idx * 380,
                                        behavior: 'smooth'
                                    });
                                }
                            }}
                            className={`w-2.5 h-2.5 rounded-full transition-all ${
                                activeDot === idx ? 'bg-amber-500 w-8' : 'bg-slate-300 hover:bg-slate-400'
                            }`}
                            aria-label={`Go to slide ${idx + 1}`}
                        />
                    ))}
                </div>

            </div>

            {/* Embedded YouTube Modal */}
            {activeVideo && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                    <div className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full p-6 relative shadow-2xl">
                        <button
                            onClick={() => setActiveVideo(null)}
                            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-700 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <h3 className="text-lg font-bold text-slate-900 mb-4 pr-10">{activeVideo.title}</h3>

                        <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200 bg-black">
                            <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                                title={activeVideo.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
