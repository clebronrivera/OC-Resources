import React from 'react';
import { BookOpen, AlertTriangle, Scale, LayoutGrid, Globe, FileText, CheckSquare } from 'lucide-react';
import { useLang, t } from '../i18n.jsx';

export default function Nav({ activePage, setActivePage }) {
    const { lang, toggle } = useLang();
    const tx = t[lang].nav;

    const navItems = [
        { id: 'directory', labelKey: 'directory', icon: LayoutGrid, color: 'from-orange-500 to-orange-600' },
        { id: 'milestones', labelKey: 'milestones', icon: BookOpen, color: 'from-emerald-500 to-emerald-600' },
        { id: 'support', labelKey: 'support', icon: CheckSquare, color: 'from-blue-500 to-indigo-600' },
        { id: 'rights', labelKey: 'rights', icon: FileText, color: 'from-blue-500 to-blue-600' },
        { id: 'advocacy', labelKey: 'advocacy', icon: Scale, color: 'from-indigo-500 to-indigo-600' },
        { id: 'crisis', labelKey: 'crisis', icon: AlertTriangle, color: 'from-red-500 to-rose-600' },
    ];

    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm print:hidden">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2">

                    {navItems.map(({ id, labelKey, icon: Icon, color }) => {
                        const isActive = activePage === id;
                        return (
                            <button
                                key={id}
                                onClick={() => setActivePage(id)}
                                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 whitespace-nowrap ${isActive
                                    ? `bg-gradient-to-r ${color} text-white shadow-md`
                                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                                    }`}
                            >
                                <Icon size={15} />
                                {tx[labelKey]}
                            </button>
                        );
                    })}

                    {/* Language toggle — pushed to the right */}
                    <div className="ml-auto pl-2 shrink-0">
                        <button
                            onClick={toggle}
                            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200 whitespace-nowrap"
                            title={lang === 'en' ? 'Cambiar a Español' : 'Switch to English'}
                        >
                            <Globe size={14} />
                            {tx.langBtn}
                        </button>
                    </div>

                </div>
            </div>
        </nav>
    );
}
