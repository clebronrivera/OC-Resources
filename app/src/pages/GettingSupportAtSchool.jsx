import React, { useState } from 'react';
import { BookOpen, CheckSquare } from 'lucide-react';
import { useLang, t } from '../i18n.jsx';

export default function GettingSupportAtSchool() {
    const [checked, setChecked] = useState({});
    const { lang } = useLang();
    const tx = t[lang].sup;

    const toggleCheck = (i) => setChecked(prev => ({ ...prev, [i]: !prev[i] }));

    return (
        <div className="min-h-screen bg-slate-50 pb-16">
            {/* Hero */}
            <header className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white pt-12 pb-20 px-6 text-center">
                <div className="max-w-3xl mx-auto">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl mb-4">
                        <BookOpen size={32} className="text-white" />
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black mb-3 leading-tight whitespace-pre-line">
                        {tx.pageTitle}
                    </h1>
                    <p className="text-blue-100 text-lg max-w-xl mx-auto">
                        {tx.pageSubtitle}
                    </p>
                </div>
            </header>

            <div className="max-w-3xl mx-auto px-4 -mt-10">
                {/* Evaluation Prep Checklist */}
                <section>
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-slate-100">
                            <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                                <CheckSquare size={20} className="text-blue-500" />
                                {tx.pageSubtitle}
                            </h2>
                            <p className="text-sm text-slate-500 mt-1">{tx.prepSubtitle}</p>
                        </div>
                        <div className="divide-y divide-slate-100">
                            {tx.prepSteps.map((step, i) => (
                                <button
                                    key={i}
                                    onClick={() => toggleCheck(i)}
                                    className="w-full flex items-start gap-4 p-5 text-left hover:bg-slate-50 transition-colors"
                                >
                                    <div className={`mt-0.5 w-5 h-5 rounded shrink-0 flex items-center justify-center border-2 transition-colors ${checked[i] ? 'bg-blue-500 border-blue-500' : 'border-slate-300'
                                        }`}>
                                        {checked[i] && <span className="text-white text-xs font-black">✓</span>}
                                    </div>
                                    <div>
                                        <p className={`font-bold text-sm ${checked[i] ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                                            {step.label}
                                        </p>
                                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{step.detail}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                        <div className="p-5 bg-amber-50 border-t border-amber-100">
                            <p className="text-xs text-amber-800 leading-relaxed">
                                {tx.legalNote}
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
