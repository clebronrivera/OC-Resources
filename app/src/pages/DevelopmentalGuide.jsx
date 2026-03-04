import React from 'react';
import { Baby, Phone, ArrowRight, AlertCircle } from 'lucide-react';
import { useLang, t } from '../i18n.jsx';

const milestoneColors = [
    { color: 'emerald', bgColor: 'bg-emerald-50', borderColor: 'border-emerald-200', badgeColor: 'bg-emerald-500' },
    { color: 'sky', bgColor: 'bg-sky-50', borderColor: 'border-sky-200', badgeColor: 'bg-sky-500' },
    { color: 'violet', bgColor: 'bg-violet-50', borderColor: 'border-violet-200', badgeColor: 'bg-violet-500' },
    { color: 'rose', bgColor: 'bg-rose-50', borderColor: 'border-rose-200', badgeColor: 'bg-rose-500' },
];

const pipelineColors = [
    { color: 'from-emerald-500 to-teal-600', icon: '👶', phone: '1-800-218-0001' },
    { color: 'from-indigo-500 to-purple-600', icon: '🎒', phone: '(407) 317-3660' },
];

export default function DevelopmentalGuide() {
    const { lang } = useLang();
    const tx = t[lang].dev;

    return (
        <div className="min-h-screen bg-slate-50 pb-16">
            {/* Hero */}
            <header className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white pt-12 pb-20 px-6 text-center">
                <div className="max-w-3xl mx-auto">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl mb-4">
                        <Baby size={32} className="text-white" />
                    </div>
                    <h1 className="text-3xl md:text-5xl font-black mb-3 leading-tight whitespace-pre-line">
                        {tx.pageTitle}
                    </h1>
                    <p className="text-emerald-100 text-lg max-w-xl mx-auto">
                        {tx.pageSubtitle}
                    </p>
                </div>
            </header>

            <div className="max-w-5xl mx-auto px-4 -mt-10">

                {/* Red Flags Section */}
                <section className="mb-12">
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-slate-100">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-amber-50 rounded-xl">
                                    <AlertCircle size={20} className="text-amber-500" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-black text-slate-900">{tx.redFlagsTitle}</h2>
                                    <p className="text-sm text-slate-500">{tx.redFlagsSubtitle}</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {tx.milestones.map((m, idx) => {
                                const c = milestoneColors[idx];
                                return (
                                    <div key={m.age} className={`${c.bgColor} ${c.borderColor} border rounded-xl p-4`}>
                                        <div className="flex items-center gap-2 mb-3">
                                            <span className={`${c.badgeColor} text-white text-xs font-black px-3 py-1 rounded-full`}>
                                                {tx.by} {m.age}
                                            </span>
                                        </div>
                                        <ul className="space-y-2">
                                            {m.flags.map((flag, i) => (
                                                <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                                                    <span className="text-red-400 mt-0.5 shrink-0">⚠</span>
                                                    {flag}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Florida Referral Pipeline */}
                <section className="mb-12">
                    <h2 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
                        <ArrowRight size={20} className="text-emerald-500" />
                        {tx.pipelineTitle}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {tx.pipeline.map((p, idx) => {
                            const c = pipelineColors[idx];
                            return (
                                <div key={p.entity} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                                    <div className={`bg-gradient-to-r ${c.color} p-5 text-white`}>
                                        <p className="text-3xl mb-2">{c.icon}</p>
                                        <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">{p.law}</p>
                                        <h3 className="text-xl font-black">{p.range}</h3>
                                        <p className="text-white/80 text-sm mt-1">{p.entity}</p>
                                    </div>
                                    <div className="p-5">
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">{tx.processLabel}</p>
                                        <ol className="space-y-2 mb-4">
                                            {p.process.map((step, i) => (
                                                <li key={i} className="flex items-center gap-3 text-sm text-slate-700">
                                                    <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-black flex items-center justify-center shrink-0">
                                                        {i + 1}
                                                    </span>
                                                    {step}
                                                </li>
                                            ))}
                                        </ol>
                                        <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 mb-3">
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">{tx.outcomeLabel}</p>
                                            <p className="text-sm font-bold text-slate-800">{p.outcome}</p>
                                        </div>
                                        <a
                                            href={`tel:${c.phone.replace(/[^0-9]/g, '')}`}
                                            className="flex items-center gap-2 text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
                                        >
                                            <Phone size={14} />
                                            {c.phone}
                                        </a>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

            </div>
        </div>
    );
}
