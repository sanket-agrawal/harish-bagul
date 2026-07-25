'use client';

import React from 'react';
import { X, Key, Copy } from 'lucide-react';

interface ServiceAccountModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ServiceAccountModal({ isOpen, onClose }: ServiceAccountModalProps) {
    if (!isOpen) return null;

    const copyEnvSnippet = () => {
        const text = `GOOGLE_SERVICE_ACCOUNT_EMAIL=apollo-service-account@project.iam.gserviceaccount.com\nGOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\\nYOUR_PRIVATE_KEY_HERE\\n-----END PRIVATE KEY-----"\nSPREADSHEET_ID=1A2b3C4d5E6f7G8h9I0j-YourSpreadsheetId`;
        navigator.clipboard.writeText(text);
        alert('Environment Variables Snippet Copied to Clipboard!');
    };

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
                    <Key className="w-5 h-5" />
                    <span>Vercel / Netlify Google Service Account Setup</span>
                </h3>

                <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                    To enable automated live appending to your Google Sheet with month-wise tabs on Vercel or Netlify:
                </p>

                <ol className="space-y-3 text-xs text-slate-700 mb-6 list-decimal list-inside leading-relaxed">
                    <li>
                        Create a Service Account in <strong>Google Cloud Console</strong> & generate a Service Account JSON Key.
                    </li>
                    <li>
                        Share your target Google Sheet with the Service Account email address giving it <strong>Editor</strong> permission.
                    </li>
                    <li>
                        In your <strong>Vercel / Netlify Project Settings &gt; Environment Variables</strong>, add the following 3 variables:
                    </li>
                </ol>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-[11px] text-emerald-400 relative mb-6">
                    <button
                        onClick={copyEnvSnippet}
                        className="absolute top-3 right-3 p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center gap-1 text-[10px]"
                        title="Copy Snippet"
                    >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                    </button>

                    <div className="space-y-1">
                        <div>GOOGLE_SERVICE_ACCOUNT_EMAIL=apollo-service-account@project.iam.gserviceaccount.com</div>
                        <div>GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_KEY\n-----END PRIVATE KEY-----"</div>
                        <div>SPREADSHEET_ID=your_google_sheet_id_here</div>
                    </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800">
                    <strong>Month-Wise Auto Tab Creation:</strong> The API Route Handler automatically checks if a tab like <code>July_2026</code> exists when a submission comes in. If it does not exist, it creates the tab and sets up the header row automatically!
                </div>

            </div>
        </div>
    );
}
