import React, { useState } from 'react';
import { Scale, ChevronDown, ChevronUp, Shield, FileText, Clock, Star, Phone } from 'lucide-react';
import { useLang, t } from '../i18n.jsx';

const phaseIcons = [Clock, FileText, Shield];
const phaseColors = ['indigo', 'violet', 'purple'];

const colorMap = {
    indigo: { bg: 'bg-indigo-50', border: 'border-indigo-200', badge: 'bg-indigo-100 text-indigo-700', icon: 'text-indigo-500', number: 'bg-indigo-500' },
    violet: { bg: 'bg-violet-50', border: 'border-violet-200', badge: 'bg-violet-100 text-violet-700', icon: 'text-violet-500', number: 'bg-violet-500' },
    purple: { bg: 'bg-purple-50', border: 'border-purple-200', badge: 'bg-purple-100 text-purple-700', icon: 'text-purple-500', number: 'bg-purple-500' },
};

export default function AdvocacyGuide() {
    const [openPhase, setOpenPhase] = useState(0);
    const { lang } = useLang();
    const tx = t[lang].adv;

    return (
        <div className="min-h-screen bg-slate-50 pb-16">
            {/* Hero */}
            <header className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white pt-12 pb-20 px-6 text-center">
                <div className="max-w-3xl mx-auto">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl mb-4">
                        <Scale size={32} className="text-white" />
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black mb-3 leading-tight">
                        {tx.pageTitle}
                    </h1>
                    <p className="text-indigo-100 text-lg max-w-xl mx-auto">
                        {tx.pageSubtitle}
                    </p>
                </div>
            </header>

            <div className="max-w-5xl mx-auto px-4 -mt-10">

                {/* IEP vs 504 Comparison */}
                <section className="mb-12">
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-slate-100">
                            <h2 className="text-xl font-black text-slate-900">{tx.compTitle}</h2>
                            <p className="text-sm text-slate-500 mt-1">{tx.compSubtitle}</p>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-slate-100">
                                        <th className="py-3 px-6 text-left text-xs font-bold uppercase tracking-widest text-slate-400 w-1/4">{tx.colCriteria}</th>
                                        <th className="py-3 px-6 text-left text-xs font-bold uppercase tracking-widest text-indigo-500 w-[37.5%]">
                                            <span className="inline-flex items-center gap-1.5">
                                                <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                                                {tx.colIEP}
                                            </span>
                                        </th>
                                        <th className="py-3 px-6 text-left text-xs font-bold uppercase tracking-widest text-violet-500 w-[37.5%]">
                                            <span className="inline-flex items-center gap-1.5">
                                                <span className="w-2 h-2 rounded-full bg-violet-500"></span>
                                                {tx.col504}
                                            </span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {tx.comparison.map((row, i) => (
                                        <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                                            <td className="py-3.5 px-6 text-xs font-bold text-slate-500 uppercase tracking-wide">{row.label}</td>
                                            <td className="py-3.5 px-6 text-slate-700 leading-relaxed">{row.iep}</td>
                                            <td className="py-3.5 px-6 text-slate-700 leading-relaxed">{row.plan504}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* Before / During / After Accordion */}
                <section className="mb-12">
                    <h2 className="text-xl font-black text-slate-900 mb-4">{tx.strategyTitle}</h2>
                    <div className="space-y-3">
                        {tx.phases.map((phase, pi) => {
                            const colorKey = phaseColors[pi];
                            const colors = colorMap[colorKey];
                            const Icon = phaseIcons[pi];
                            const isOpen = openPhase === pi;
                            return (
                                <div key={pi} className={`bg-white rounded-2xl border ${isOpen ? colors.border : 'border-slate-200'} shadow-sm overflow-hidden transition-all`}>
                                    <button
                                        onClick={() => setOpenPhase(isOpen ? null : pi)}
                                        className={`w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`p-2 ${colors.bg} rounded-xl`}>
                                                <Icon size={18} className={colors.icon} />
                                            </div>
                                            <div>
                                                <span className={`text-[10px] font-black uppercase tracking-widest ${colors.icon}`}>{tx.stepOf} {pi + 1} {tx.of3}</span>
                                                <p className="text-base font-black text-slate-900">{phase.phase}</p>
                                            </div>
                                        </div>
                                        {isOpen
                                            ? <ChevronUp size={18} className="text-slate-400 shrink-0" />
                                            : <ChevronDown size={18} className="text-slate-400 shrink-0" />
                                        }
                                    </button>
                                    {isOpen && (
                                        <div className="px-5 pb-5 space-y-3">
                                            {phase.steps.map((step, si) => (
                                                <div key={si} className={`${colors.bg} rounded-xl p-4 flex gap-3`}>
                                                    <span className={`${colors.number} text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5`}>
                                                        {si + 1}
                                                    </span>
                                                    <div>
                                                        <p className="text-sm font-bold text-slate-900 mb-0.5">{step.title}</p>
                                                        <p className="text-xs text-slate-600 leading-relaxed">{step.detail}</p>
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

                {/* FES-UA Callout */}
                <section>
                    <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-6 text-white shadow-lg">
                        <div className="flex items-start gap-4">
                            <div className="p-2.5 bg-white/20 rounded-xl shrink-0">
                                <Star size={22} className="text-white" />
                            </div>
                            <div className="flex-1">
                                <p className="text-xs font-black uppercase tracking-widest opacity-80 mb-1">{tx.keyResource}</p>
                                <h3 className="text-2xl font-black mb-2">{tx.fesTitle}</h3>
                                <p className="text-white/90 text-sm leading-relaxed mb-4">{tx.fesBody}</p>
                                <div className="flex flex-wrap gap-3">
                                    <a
                                        href="tel:18777357837"
                                        className="flex items-center gap-2 bg-white text-orange-600 font-bold text-sm px-4 py-2 rounded-xl hover:bg-orange-50 transition-colors"
                                    >
                                        <Phone size={14} />
                                        1-877-735-7837
                                    </a>
                                    <span className="flex items-center gap-2 bg-white/20 text-white font-bold text-sm px-4 py-2 rounded-xl">
                                        stepupforstudents.org
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
}
