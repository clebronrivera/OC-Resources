import React, { useState } from 'react';
import {
    Heart, Home, Utensils, Shield, Activity, Brain,
    Baby, BookOpen, Backpack, Monitor, Trophy, Briefcase,
    Scale, Building, Bus, Phone, Globe, MapPin, Printer,
    Info, Search, Stethoscope, Wallet, Coins, Users, HeartPulse,
    Apple, Landmark, GraduationCap, School, User, Calendar,
    Flame, Waves, Soup, Sparkles
} from 'lucide-react';
import { useLang, t } from '../i18n.jsx';

// The icons are fixed and don't change with language
const resourceIcons = [
    <Shield className="text-rose-500" />, <HeartPulse className="text-rose-500" />,
    <Stethoscope className="text-rose-500" />, <Heart className="text-rose-500" />,
    <Activity className="text-rose-500" />, <Brain className="text-indigo-500" />,
    <Users className="text-indigo-500" />, <GraduationCap className="text-emerald-500" />,
    <Waves className="text-emerald-500" />, <Sparkles className="text-emerald-500" />,
    <Search className="text-emerald-500" />, <School className="text-emerald-500" />,
    <Apple className="text-orange-500" />, <Soup className="text-orange-500" />,
    <Utensils className="text-orange-500" />, <Backpack className="text-orange-500" />,
    <Wallet className="text-amber-600" />, <Flame className="text-amber-600" />,
    <Landmark className="text-amber-600" />, <Coins className="text-amber-600" />,
    <Home className="text-purple-600" />, <Users className="text-purple-600" />,
    <Trophy className="text-purple-600" />,
];

// Category data — color stays the same, name comes from translations
const categoryMeta = [
    { key: 'All', icon: <Info size={18} />, color: 'bg-slate-500' },
    { key: 'Health & Wellness', icon: <Activity size={18} />, color: 'bg-rose-500' },
    { key: 'Mental Health', icon: <Brain size={18} />, color: 'bg-indigo-500' },
    { key: 'Education & Special Needs', icon: <BookOpen size={18} />, color: 'bg-emerald-500' },
    { key: 'Food & Nutrition', icon: <Utensils size={18} />, color: 'bg-orange-500' },
    { key: 'Financial & Crisis Aid', icon: <Coins size={18} />, color: 'bg-amber-600' },
    { key: 'Community & Recreation', icon: <Users size={18} />, color: 'bg-purple-600' },
];

// Which category (EN key) each resource belongs to — stable index
const resourceCategories = [
    'Health & Wellness', 'Health & Wellness', 'Health & Wellness', 'Health & Wellness', 'Health & Wellness',
    'Mental Health', 'Mental Health',
    'Education & Special Needs', 'Education & Special Needs', 'Education & Special Needs', 'Education & Special Needs', 'Education & Special Needs',
    'Food & Nutrition', 'Food & Nutrition', 'Food & Nutrition', 'Food & Nutrition',
    'Financial & Crisis Aid', 'Financial & Crisis Aid', 'Financial & Crisis Aid', 'Financial & Crisis Aid',
    'Community & Recreation', 'Community & Recreation', 'Community & Recreation',
];

// Contact info stays the same regardless of language
const resourceContacts = [
    { addr: 'Statewide / Online', phone: '1-888-540-5437', web: 'floridakidcare.org' },
    { addr: 'Regional CMS Offices', phone: '1-800-218-0001', web: 'floridahealth.gov' },
    { addr: '6535 Nemours Pkwy, Orlando', phone: '(407) 567-4000', web: 'nemours.org' },
    { addr: 'Statewide / Local Partners', phone: '(850) 488-4668', web: 'healthyfamiliesfla.org' },
    { addr: 'Multiple Orange County Sites', phone: '(407) 905-8827', web: 'chcfl.org' },
    { addr: 'CFBHN Managing Entity', phone: '(813) 740-4811', web: 'myflfamilies.com' },
    { addr: 'Orlando / Virtual Sessions', phone: '(407) 253-1900', web: 'namigo.org' },
    { addr: 'Step Up For Students', phone: '1-877-735-7837', web: 'stepupforstudents.org' },
    { addr: 'OCPS District Office', phone: '(407) 317-3200', web: 'ocps.net' },
    { addr: 'ELC of Orange County', phone: '(407) 841-6607', web: 'elcoforangecounty.org' },
    { addr: '6501 Magic Way, Orlando', phone: '(407) 317-3660', web: 'fdlrs.org' },
    { addr: 'OCPS Title I Department', phone: '(407) 317-3200', web: 'ocps.net' },
    { addr: 'USDA / Florida DCF', phone: '1-866-3-HUNGRY', web: 'fns.usda.gov' },
    { addr: 'National Service', phone: '1-866-3-HUNGRY', web: 'fns.usda.gov' },
    { addr: '411 Mercy Dr., Orlando', phone: '(407) 295-1066', web: 'feedhopenow.org' },
    { addr: '6501 Magic Way, Orlando', phone: '(407) 318-3123', web: 'agiftforteaching.org' },
    { addr: 'Orange County Community Action', phone: '(407) 836-9333', web: 'ocfl.net' },
    { addr: 'OC Community Action', phone: '(407) 836-9333', web: 'ocfl.net/liheap' },
    { addr: 'DCF Online Portal', phone: '1-866-762-2237', web: 'myflorida.com' },
    { addr: '2-1-1 Referral / Local Sites', phone: '2-1-1', web: 'irs.gov/vita' },
    { addr: '9450 S. Orange Ave., Orlando', phone: '(407) 254-9450', web: 'ocfl.net/ncf' },
    { addr: '3500 W. Colonial Dr., Orlando', phone: '(407) 522-2252', web: '4cflorida.org' },
    { addr: '1751 Rhode Island Woods Cir', phone: '(407) 254-9065', web: 'ocfl.net' },
];

const ResourceDirectory = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const { lang } = useLang();
    const tx = t[lang].dir;

    const filteredResources = tx.resources
        .map((r, i) => ({ ...r, icon: resourceIcons[i], contact: resourceContacts[i], cat: resourceCategories[i] }))
        .filter(r => activeCategory === 'All' || r.cat === activeCategory);

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-12 print:bg-white print:pb-0">
            <header className="bg-gradient-to-r from-orange-500 to-orange-600 text-white pt-12 pb-16 px-6 text-center print:text-slate-900 print:bg-white print:pb-8">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl md:text-5xl font-black uppercase mb-2 tracking-tight">{tx.pageTitle}</h1>
                    <p className="text-lg opacity-90 max-w-2xl mx-auto">{tx.pageSubtitle}</p>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 -mt-8 relative z-20 print:mt-0 print:px-0">

                {/* Filtering (Screen Only) */}
                <div className="flex flex-wrap justify-center gap-2 mb-8 bg-white p-2 rounded-2xl shadow-sm border border-slate-100 overflow-x-auto no-scrollbar print:hidden">
                    {categoryMeta.map((cat) => (
                        <button
                            key={cat.key}
                            onClick={() => setActiveCategory(cat.key)}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 whitespace-nowrap ${activeCategory === cat.key
                                ? `${cat.color} text-white shadow-lg`
                                : 'text-slate-500 hover:bg-slate-100'
                                }`}
                        >
                            {cat.icon}
                            {tx.categories[cat.key]}
                        </button>
                    ))}
                </div>

                {/* Directory Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 print:grid-cols-2 print:gap-4">
                    {filteredResources.map((item, i) => (
                        <div
                            key={i}
                            className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col print:shadow-none print:rounded-none print:border-slate-300 print:break-inside-avoid"
                        >
                            <div className="p-6 flex-grow">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="p-2 bg-slate-50 rounded-lg print:hidden">
                                        {item.icon}
                                    </div>
                                    <span className="text-[9px] font-black uppercase tracking-wider bg-slate-100 text-slate-500 px-2 py-1 rounded border border-slate-200">
                                        {tx.categories[item.cat]}
                                    </span>
                                </div>

                                <h3 className="font-bold text-lg text-slate-900 leading-tight mb-1">{item.name}</h3>
                                <p className="text-[11px] font-bold text-orange-600 uppercase tracking-wide mb-3 italic">{item.tag}</p>
                                <p className="text-slate-700 text-sm leading-relaxed mb-6">{item.desc}</p>

                                <div className="space-y-2.5 pt-4 border-t border-slate-100 mt-auto">
                                    <div className="flex items-start gap-3 text-xs">
                                        <MapPin size={13} className="text-slate-400 mt-0.5 shrink-0" />
                                        <span className="text-slate-700 font-medium">{item.contact.addr}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs">
                                        <Phone size={13} className="text-slate-400 shrink-0" />
                                        <span className="text-slate-900 font-bold">{item.contact.phone}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs">
                                        <Globe size={13} className="text-slate-400 shrink-0" />
                                        <span className="text-orange-600 font-bold">{item.contact.web}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Informational Insights */}
                <div className="mt-12 p-8 bg-white border border-slate-200 rounded-2xl print:border-slate-300 print:rounded-none">
                    <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                        <BookOpen size={20} className="text-orange-500" />
                        {tx.insightsTitle}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-[11px] text-slate-600 leading-relaxed">
                        <div>
                            <p className="font-bold text-slate-800 uppercase mb-2 tracking-widest">{tx.insightHealthTitle}</p>
                            <p>{tx.insightHealthBody}</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 uppercase mb-2 tracking-widest">{tx.insightBehaviorTitle}</p>
                            <p>{tx.insightBehaviorBody}</p>
                        </div>
                        <div>
                            <p className="font-bold text-slate-800 uppercase mb-2 tracking-widest">{tx.insightEconTitle}</p>
                            <p>{tx.insightEconBody}</p>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="mt-12 pb-12 text-center text-slate-400 text-sm print:pb-0">
                <p>&copy; 2024 Florida Family Resource Guide • Serving Meadow Woods, Taft & Greater Orlando</p>
            </footer>

            {/* Print Button */}
            <div className="fixed bottom-6 right-6 print:hidden z-50">
                <button
                    onClick={() => window.print()}
                    className="bg-slate-900 text-white px-6 py-4 rounded-full font-bold shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                >
                    <Printer size={20} />
                    <span>{tx.printBtn}</span>
                </button>
            </div>
        </div>
    );
};

export default ResourceDirectory;
