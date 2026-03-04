import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import Nav from './components/Nav.jsx';
import ResourceDirectory from './pages/ResourceDirectory.jsx';
import DevelopmentalGuide from './pages/DevelopmentalGuide.jsx';
import AdvocacyGuide from './pages/AdvocacyGuide.jsx';
import CrisisProtocol from './pages/CrisisProtocol.jsx';
import GettingSupportAtSchool from './pages/GettingSupportAtSchool.jsx';
import ParentRights from './pages/ParentRights.jsx';
import { useLang, t } from './i18n.jsx';

export default function App() {
    const [activePage, setActivePage] = useState('directory');
    const { lang } = useLang();
    const tx = t[lang].footer;

    const pages = {
        directory: <ResourceDirectory />,
        milestones: <DevelopmentalGuide />,
        advocacy: <AdvocacyGuide />,
        crisis: <CrisisProtocol />,
        support: <GettingSupportAtSchool />,
        rights: <ParentRights />,
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
            <Nav activePage={activePage} setActivePage={setActivePage} />
            <main className="flex-1">{pages[activePage]}</main>

            {/* Shared Footer */}
            <footer className="bg-white border-t border-slate-200 py-6 px-4 text-center print:hidden">
                <p className="text-xs text-slate-400 mb-2">
                    {tx.contact}
                </p>
                <div className="flex items-center justify-center gap-2">
                    <Mail size={14} className="text-orange-500" />
                    <span className="text-sm font-bold text-slate-700">Carlos Lebron Rivera</span>
                    <span className="text-slate-300">·</span>
                    <a
                        href="mailto:CLEBRONrivera@icloud.com"
                        className="text-sm font-semibold text-orange-500 hover:text-orange-600 hover:underline transition-colors"
                    >
                        CLEBRONrivera@icloud.com
                    </a>
                </div>
            </footer>
        </div>
    );
}
