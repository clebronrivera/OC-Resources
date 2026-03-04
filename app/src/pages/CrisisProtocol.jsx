import React, { useState } from 'react';
import { AlertTriangle, Phone, Zap, Shield, Clock, ChevronRight, Printer } from 'lucide-react';
import { useLang, t } from '../i18n.jsx';

const phaseColorKeys = ['red', 'amber', 'indigo'];
const phaseGradients = ['from-red-500 to-rose-600', 'from-amber-500 to-orange-500', 'from-indigo-500 to-violet-600'];
const phaseBorders = ['border-red-200', 'border-amber-200', 'border-indigo-200'];

const colorMap = {
    red: { badge: 'bg-red-500', bg: 'bg-red-50', border: 'border-red-100', num: 'bg-red-500', text: 'text-red-600', callout: 'bg-red-100 text-red-700 border-red-200' },
    amber: { badge: 'bg-amber-500', bg: 'bg-amber-50', border: 'border-amber-100', num: 'bg-amber-500', text: 'text-amber-600', callout: 'bg-amber-100 text-amber-700 border-amber-200' },
    indigo: { badge: 'bg-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-100', num: 'bg-indigo-500', text: 'text-indigo-600', callout: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
};

// Quick dials contact info stays language-agnostic
const quickDialContacts = [
    { number: '2-1-1', href: 'tel:211', color: 'bg-red-500' },
    { number: '(407) 836-9333', href: 'tel:4078369333', color: 'bg-amber-500' },
    { number: '(407) 841-8310', href: 'tel:4078418310', color: 'bg-indigo-500' },
    { number: '1-866-762-2237', href: 'tel:18667622237', color: 'bg-emerald-500' },
];

// Step hrefs stay the same
const stepHrefs = [
    ['tel:211', 'https://www.myflorida.com', 'tel:4074239100'],
    ['https://maps.google.com/?q=9450+S+Orange+Ave+Orlando+FL', 'tel:4078369333'],
    ['tel:4078418310', 'tel:4073173200'],
];

export default function CrisisProtocol() {
    const [openPhase, setOpenPhase] = useState(0);
    const { lang } = useLang();
    const tx = t[lang].crisis;

    return (
        <div className="min-h-screen bg-slate-50 pb-16">
            {/* Hero */}
            <header className="bg-gradient-to-r from-red-600 to-rose-700 text-white pt-12 pb-20 px-6 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-8 left-1/4 w-32 h-32 rounded-full border-4 border-white pulse-ring"></div>
                    <div className="absolute bottom-4 right-1/4 w-24 h-24 rounded-full border-4 border-white pulse-ring" style={{ animationDelay: '0.5s' }}></div>
                </div>
                <div className="relative max-w-3xl mx-auto">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl mb-4">
                        <AlertTriangle size={32} className="text-white" />
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black mb-3 leading-tight">
                        {tx.pageTitle}
                    </h1>
                    <p className="text-rose-100 text-lg max-w-xl mx-auto">
                        {tx.pageSubtitle}
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-sm font-bold px-5 py-2.5 rounded-full border border-white/30">
                        <Zap size={15} />
                        {tx.orderNote}
                    </div>
                </div>
            </header>

            <div className="max-w-4xl mx-auto px-4 -mt-10">

                {/* Quick Dial Cards */}
                <section className="mb-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {tx.quickDials.map((d, i) => {
                            const c = quickDialContacts[i];
                            return (
                                <a
                                    key={d.label}
                                    href={c.href}
                                    className={`${c.color} text-white rounded-2xl p-4 shadow-lg hover:scale-105 active:scale-95 transition-all text-center block`}
                                >
                                    <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-1">{d.sublabel}</p>
                                    <p className="text-xs font-black mb-1">{d.label}</p>
                                    <p className="text-base font-black">{c.number}</p>
                                    <div className="flex items-center justify-center gap-1 mt-2 text-[10px] font-bold opacity-80">
                                        <Phone size={10} />
                                        {tx.tapCall}
                                    </div>
                                </a>
                            );
                        })}
                    </div>
                </section>

                {/* Phase Steps */}
                <section className="mb-10">
                    <h2 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
                        <Clock size={20} className="text-red-500" />
                        {tx.phasePlanTitle}
                    </h2>
                    <div className="space-y-4">
                        {tx.phases.map((p, pi) => {
                            const colorKey = phaseColorKeys[pi];
                            const c = colorMap[colorKey];
                            const isOpen = openPhase === pi;
                            return (
                                <div key={pi} className={`bg-white rounded-2xl border ${isOpen ? phaseBorders[pi] : 'border-slate-200'} shadow-sm overflow-hidden transition-all`}>
                                    <button
                                        onClick={() => setOpenPhase(isOpen ? null : pi)}
                                        className="w-full flex items-center gap-4 p-5 text-left hover:bg-slate-50 transition-colors"
                                    >
                                        <div className={`bg-gradient-to-br ${phaseGradients[pi]} text-white rounded-xl p-3 shrink-0`}>
                                            <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">{tx.phaseLabel}</p>
                                            <p className="text-2xl font-black leading-none">{pi + 1}</p>
                                        </div>
                                        <div className="flex-1">
                                            <p className={`text-[10px] font-black uppercase tracking-widest ${c.text}`}>{p.timeframe}</p>
                                            <p className="text-lg font-black text-slate-900">{p.title}</p>
                                            <p className="text-xs text-slate-500">{p.steps.length} {p.steps.length > 1 ? tx.actionsLabel : tx.actionLabel}</p>
                                        </div>
                                        <ChevronRight size={18} className={`text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                                    </button>

                                    {isOpen && (
                                        <div className="px-5 pb-5 space-y-4">
                                            {p.steps.map((step, si) => (
                                                <div key={si} className={`${c.bg} ${c.border} border rounded-xl p-4`}>
                                                    <div className="flex items-start gap-3">
                                                        <span className={`${c.num} text-white text-[11px] font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5`}>
                                                            {si + 1}
                                                        </span>
                                                        <div className="flex-1">
                                                            <p className="text-sm font-black text-slate-900 mb-1">{step.action}</p>
                                                            <p className="text-xs text-slate-600 leading-relaxed mb-3">{step.detail}</p>
                                                            <a
                                                                href={stepHrefs[pi][si]}
                                                                className={`inline-flex items-center gap-1.5 ${c.callout} border text-xs font-black px-3 py-1.5 rounded-lg hover:opacity-80 transition-opacity`}
                                                            >
                                                                <Phone size={11} />
                                                                {step.callout}
                                                                <span className="opacity-60">— {step.calloutLabel}</span>
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Warning Banner */}
                <section>
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start gap-4">
                        <div className="p-2.5 bg-slate-100 rounded-xl shrink-0">
                            <Shield size={20} className="text-slate-600" />
                        </div>
                        <div>
                            <p className="font-black text-slate-900 text-sm mb-1">{tx.warningTitle}</p>
                            <p className="text-xs text-slate-500 leading-relaxed">{tx.warningBody}</p>
                        </div>
                    </div>
                </section>

                {/* Print */}
                <div className="fixed bottom-6 right-6 print:hidden z-50">
                    <button
                        onClick={() => window.print()}
                        className="bg-red-600 text-white px-6 py-4 rounded-full font-bold shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                    >
                        <Printer size={20} />
                        <span>{tx.printBtn}</span>
                    </button>
                </div>

            </div>
        </div>
    );
}
