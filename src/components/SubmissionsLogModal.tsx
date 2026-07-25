'use client';

import React, { useState, useEffect } from 'react';
import { X, Database, Download } from 'lucide-react';
import { InquiryRecord } from '@/lib/types';

interface SubmissionsLogModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SubmissionsLogModal({ isOpen, onClose }: SubmissionsLogModalProps) {
    const [records, setRecords] = useState<InquiryRecord[]>([]);

    useEffect(() => {
        if (isOpen) {
            try {
                const raw = localStorage.getItem('titan_machinery_inquiries_db');
                if (raw) {
                    setRecords(JSON.parse(raw));
                } else {
                    setRecords([]);
                }
            } catch (e) {
                setRecords([]);
            }
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleExportCSV = () => {
        if (!records.length) {
            alert('No inquiry records found to export.');
            return;
        }

        const headers = ['ID', 'Submission Date', 'Month Tab', 'Machine Model', 'Client Name', 'Company', 'Email', 'Phone', 'Location', 'Details', 'Status'];
        const rows = records.map((r) => [
            `"${r.id}"`,
            `"${r.submissionDate}"`,
            `"${r.monthTab}"`,
            `"${(r.machineModel || '').replace(/"/g, '""')}"`,
            `"${(r.name || '').replace(/"/g, '""')}"`,
            `"${(r.company || '').replace(/"/g, '""')}"`,
            `"${(r.email || '').replace(/"/g, '""')}"`,
            `"${(r.phone || '').replace(/"/g, '""')}"`,
            `"${(r.location || '').replace(/"/g, '""')}"`,
            `"${(r.details || '').replace(/"/g, '""')}"`,
            `"${r.status}"`
        ]);

        const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', `Apollo_Inquiries_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full p-6 sm:p-8 relative shadow-2xl my-8 text-slate-900">
                
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-600 hover:text-slate-900 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pr-10">
                    <div>
                        <h3 className="text-xl font-bold text-amber-700 flex items-center gap-2">
                            <Database className="w-5 h-5" />
                            <span>Month-Wise Inquiries Log</span>
                        </h3>
                        <p className="text-xs text-slate-600 mt-1">
                            Below are all inquiries logged on this system, automatically tagged by Month Tab (e.g. <code>July_2026</code>).
                        </p>
                    </div>

                    <button
                        onClick={handleExportCSV}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 text-white font-bold text-xs hover:bg-amber-600 transition-colors shadow-xs"
                    >
                        <Download className="w-4 h-4" />
                        <span>Export CSV</span>
                    </button>
                </div>

                {/* Log Table */}
                <div className="border border-slate-200 rounded-xl overflow-hidden overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 text-amber-800 font-bold border-b border-slate-200">
                            <tr>
                                <th className="p-3">Month Tab</th>
                                <th className="p-3">Client & Company</th>
                                <th className="p-3">Requested Machine</th>
                                <th className="p-3">Contact Info</th>
                                <th className="p-3">Date</th>
                                <th className="p-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-slate-700">
                            {records.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="p-8 text-center text-slate-500">
                                        No inquiry submissions recorded yet. Submit a test quote from the contact form.
                                    </td>
                                </tr>
                            ) : (
                                records.map((r) => (
                                    <tr key={r.id} className="hover:bg-slate-50">
                                        <td className="p-3">
                                            <span className="bg-amber-50 text-amber-800 border border-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                                                {r.monthTab}
                                            </span>
                                        </td>
                                        <td className="p-3 font-semibold text-slate-900">
                                            {r.name}
                                            <div className="text-[10px] font-normal text-slate-500">{r.company}</div>
                                        </td>
                                        <td className="p-3 text-slate-800">{r.machineModel}</td>
                                        <td className="p-3">
                                            {r.email}
                                            <div className="text-[10px] text-slate-500">{r.phone}</div>
                                        </td>
                                        <td className="p-3 text-slate-500">
                                            {new Date(r.submissionDate).toLocaleDateString()}
                                        </td>
                                        <td className="p-3">
                                            <span className="bg-emerald-50 text-emerald-700 border border-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                                                {r.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    );
}
