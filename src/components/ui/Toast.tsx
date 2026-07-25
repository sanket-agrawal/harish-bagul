'use client';

import React from 'react';
import { CheckCircle2, Download, AlertCircle, X } from 'lucide-react';

export interface ToastData {
    id: string;
    title: string;
    description: string;
    type?: 'success' | 'download' | 'info';
}

interface ToastProps {
    toast: ToastData | null;
    onClose: () => void;
}

export default function Toast({ toast, onClose }: ToastProps) {
    if (!toast) return null;

    return (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom duration-300">
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xl flex items-start gap-3.5 max-w-sm sm:max-w-md text-slate-900 border-l-4 border-l-amber-500">
                {toast.type === 'download' ? (
                    <Download className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                ) : toast.type === 'info' ? (
                    <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                ) : (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                )}

                <div className="flex-1 pr-2">
                    <strong className="block text-xs font-bold text-slate-900 leading-tight mb-0.5">
                        {toast.title}
                    </strong>
                    <p className="text-xs text-slate-600 leading-relaxed">{toast.description}</p>
                </div>

                <button
                    onClick={onClose}
                    className="text-slate-400 hover:text-slate-700 p-1 rounded-md transition-colors"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
