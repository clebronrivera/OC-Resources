import React, { useState } from 'react';
import { useLang, t } from '../i18n.jsx';
import { FileText, Printer, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ParentRights() {
    const { lang } = useLang();
    const tx = t[lang].rights;

    const [activeSection, setActiveSection] = useState('guide'); // 'guide', 'generator', 'letter'
    const [step, setStep] = useState(1);
    const [progress, setProgress] = useState(25);
    const [toastMsg, setToastMsg] = useState('');

    // Form State
    const [formData, setFormData] = useState({
        parentName: '',
        parentPhone: '',
        parentEmail: '',
        studentName: '',
        studentDob: '',
        schoolName: '',
        studentGrade: '',
        contactName: '',
        requestType: 'MTSS Meeting',
        reasons: [],
        extraDetails: ''
    });

    const handleNextStep = (nextStepNum) => {
        setStep(nextStepNum);
        setProgress((nextStepNum / 4) * 100);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const showToast = (msg) => {
        setToastMsg(msg);
        setTimeout(() => setToastMsg(''), 3000);
    };

    const handleCheckboxChange = (e) => {
        const { value, checked } = e.target;
        if (checked) {
            setFormData(prev => ({ ...prev, reasons: [...prev.reasons, value] }));
        } else {
            setFormData(prev => ({ ...prev, reasons: prev.reasons.filter(r => r !== value) }));
        }
    };

    const generateLetter = () => {
        if (!formData.parentName || !formData.studentName || !formData.schoolName) {
            showToast(tx.toastError);
            return;
        }
        setActiveSection('letter');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const today = new Date().toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    const isEval = formData.requestType === 'Full ESE Evaluation';
    const requestTypeDisplay = isEval ? tx.typeEval : tx.typeMtss;

    const reasonMap = {
        'Academic Struggles': tx.reason1,
        'Behavioral/Social Issues': tx.reason2,
        'Lack of Progress': tx.reason3,
        'Suspected Disability': tx.reason4
    };

    return (
        <div className="bg-slate-50 min-h-screen text-slate-800">
            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-14 z-10 print:hidden">
                <div className="max-w-4xl mx-auto px-4 py-4 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                    <h1 className="font-bold text-xl text-blue-700 flex items-center gap-2">
                        <FileText className="w-6 h-6" />
                        {tx.pageTitle}
                    </h1>
                    <nav className="flex gap-4">
                        <button onClick={() => setActiveSection('guide')} className={`text-sm font-medium transition-colors ${activeSection === 'guide' ? 'text-blue-700 font-bold' : 'text-slate-500 hover:text-blue-600'}`}>{tx.navGuide}</button>
                        <button onClick={() => setActiveSection('generator')} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition">{tx.navCreate}</button>
                    </nav>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-4 py-8">

                {/* SECTION: EDUCATIONAL GUIDE */}
                {activeSection === 'guide' && (
                    <div className="space-y-8 animate-in fade-in duration-300">
                        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4">{tx.guideTitle}</h2>
                            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                                {tx.guideIntro.split('**').map((part, i) => i % 2 === 1 ? <strong key={i}>{part}</strong> : part)}
                            </p>

                            <div className="grid md:grid-cols-3 gap-6 mb-8">
                                <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                                    <span className="font-bold text-blue-700 block mb-2">{tx.tier1.title}</span>
                                    <p className="text-sm text-slate-600">{tx.tier1.desc}</p>
                                </div>
                                <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                                    <span className="font-bold text-indigo-700 block mb-2">{tx.tier2.title}</span>
                                    <p className="text-sm text-slate-600">{tx.tier2.desc}</p>
                                </div>
                                <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                                    <span className="font-bold text-purple-700 block mb-2">{tx.tier3.title}</span>
                                    <p className="text-sm text-slate-600">{tx.tier3.desc}</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h3 className="font-bold text-xl text-slate-800 mb-2">{tx.lawTitle}</h3>
                                    <p className="text-slate-600">{tx.lawDesc}</p>
                                </div>

                                <div className="bg-amber-50 border-l-4 border-amber-400 p-4">
                                    <h4 className="font-bold text-amber-900 mb-1 italic text-sm uppercase tracking-wide">{tx.ruleTitle}</h4>
                                    <p className="text-amber-800 text-sm">{tx.ruleDesc.split('20').map((part, i, arr) => i < arr.length - 1 ? <React.Fragment key={i}>{part}<strong>20</strong></React.Fragment> : part)}</p>
                                </div>

                                <div>
                                    <h3 className="font-bold text-xl text-slate-800 mb-2">{tx.infoTitle}</h3>
                                    <p className="text-slate-600">{tx.infoDesc}</p>
                                </div>
                            </div>

                            <div className="mt-8 pt-8 border-t border-slate-100">
                                <button onClick={() => setActiveSection('generator')} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 shadow-lg shadow-blue-200 transition">
                                    {tx.startBtn}
                                </button>
                            </div>
                        </section>
                    </div>
                )}

                {/* SECTION: GENERATOR (THE SURVEY) */}
                {activeSection === 'generator' && (
                    <div className="animate-in fade-in duration-300 print:hidden">
                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-slate-200">
                            <div className="mb-8">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="bg-blue-600 text-white w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold italic">{step}</span>
                                    <h2 className="text-xl font-bold text-slate-900">{tx.genTitle}</h2>
                                </div>
                                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                    <div className="bg-blue-600 h-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                                </div>
                            </div>

                            <form onSubmit={e => e.preventDefault()}>

                                {/* Step 1: Basic Info */}
                                {step === 1 && (
                                    <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                                        <h3 className="text-lg font-semibold text-slate-700 mb-4">{tx.step1}</h3>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{tx.parentName}</label>
                                                <input type="text" value={formData.parentName} onChange={e => setFormData({ ...formData, parentName: e.target.value })} placeholder="e.g. Jane Doe" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{tx.parentPhone}</label>
                                                <input type="text" value={formData.parentPhone} onChange={e => setFormData({ ...formData, parentPhone: e.target.value })} placeholder="(555) 000-0000" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                                            </div>
                                            <div className="md:col-span-2">
                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{tx.parentEmail}</label>
                                                <input type="email" value={formData.parentEmail} onChange={e => setFormData({ ...formData, parentEmail: e.target.value })} placeholder="jane.doe@example.com" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                                            </div>
                                        </div>
                                        <div className="pt-4">
                                            <button type="button" onClick={() => handleNextStep(2)} className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
                                                {tx.nextStep} <ChevronRight size={16} />
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Step 2: Student Info */}
                                {step === 2 && (
                                    <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                                        <h3 className="text-lg font-semibold text-slate-700 mb-4">{tx.step2}</h3>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{tx.studentName}</label>
                                                <input type="text" value={formData.studentName} onChange={e => setFormData({ ...formData, studentName: e.target.value })} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{tx.studentDob}</label>
                                                <input type="date" value={formData.studentDob} onChange={e => setFormData({ ...formData, studentDob: e.target.value })} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{tx.schoolName}</label>
                                                <input type="text" value={formData.schoolName} onChange={e => setFormData({ ...formData, schoolName: e.target.value })} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{tx.studentGrade}</label>
                                                <input type="text" value={formData.studentGrade} onChange={e => setFormData({ ...formData, studentGrade: e.target.value })} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
                                            </div>
                                            <div className="md:col-span-2">
                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{tx.contactName}</label>
                                                <input type="text" value={formData.contactName} onChange={e => setFormData({ ...formData, contactName: e.target.value })} placeholder="e.g. Principal Smith" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
                                            </div>
                                        </div>
                                        <div className="pt-4 flex gap-4">
                                            <button type="button" onClick={() => handleNextStep(1)} className="px-6 py-3 bg-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-300 flex items-center justify-center gap-2">
                                                <ChevronLeft size={16} /> {tx.back}
                                            </button>
                                            <button type="button" onClick={() => handleNextStep(3)} className="flex-1 px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
                                                {tx.nextStep} <ChevronRight size={16} />
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Step 3: Request Type */}
                                {step === 3 && (
                                    <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                                        <h3 className="text-lg font-semibold text-slate-700 mb-4">{tx.step3}</h3>
                                        <div className="space-y-3">
                                            <label className={`flex items-start p-4 border rounded-xl cursor-pointer transition ${formData.requestType === 'MTSS Meeting' ? 'bg-blue-50 border-blue-500' : 'bg-slate-50 border-slate-200 hover:bg-white hover:border-blue-400'}`}>
                                                <input type="radio" name="requestType" value="MTSS Meeting" checked={formData.requestType === 'MTSS Meeting'} onChange={e => setFormData({ ...formData, requestType: e.target.value })} className="mt-1 w-5 h-5 text-blue-600" />
                                                <div className="ml-3">
                                                    <span className="block font-bold text-slate-800">{tx.typeMtss}</span>
                                                    <span className="text-sm text-slate-500">{tx.typeMtssDesc}</span>
                                                </div>
                                            </label>
                                            <label className={`flex items-start p-4 border rounded-xl cursor-pointer transition ${formData.requestType === 'Full ESE Evaluation' ? 'bg-blue-50 border-blue-500' : 'bg-slate-50 border-slate-200 hover:bg-white hover:border-blue-400'}`}>
                                                <input type="radio" name="requestType" value="Full ESE Evaluation" checked={formData.requestType === 'Full ESE Evaluation'} onChange={e => setFormData({ ...formData, requestType: e.target.value })} className="mt-1 w-5 h-5 text-blue-600" />
                                                <div className="ml-3">
                                                    <span className="block font-bold text-slate-800">{tx.typeEval}</span>
                                                    <span className="text-sm text-slate-500">{tx.typeEvalDesc}</span>
                                                </div>
                                            </label>
                                        </div>
                                        <div className="pt-4 flex gap-4">
                                            <button type="button" onClick={() => handleNextStep(2)} className="px-6 py-3 bg-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-300 flex items-center justify-center gap-2">
                                                <ChevronLeft size={16} /> {tx.back}
                                            </button>
                                            <button type="button" onClick={() => handleNextStep(4)} className="flex-1 px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
                                                {tx.nextStep} <ChevronRight size={16} />
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Step 4: Reasons & Examples */}
                                {step === 4 && (
                                    <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                                        <h3 className="text-lg font-semibold text-slate-700 mb-2">{tx.step4}</h3>
                                        <p className="text-sm text-slate-500 mb-4 italic">{tx.step4Sub}</p>

                                        <div className="space-y-3">
                                            {[
                                                { id: 'Academic Struggles', title: tx.reason1, desc: tx.reason1Desc },
                                                { id: 'Behavioral/Social Issues', title: tx.reason2, desc: tx.reason2Desc },
                                                { id: 'Lack of Progress', title: tx.reason3, desc: tx.reason3Desc },
                                                { id: 'Suspected Disability', title: tx.reason4, desc: tx.reason4Desc }
                                            ].map(reason => (
                                                <div key={reason.id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                                                    <label className="flex items-start cursor-pointer">
                                                        <input type="checkbox" value={reason.id} checked={formData.reasons.includes(reason.id)} onChange={handleCheckboxChange} className="mt-1 w-5 h-5 text-blue-600 rounded" />
                                                        <div className="ml-3">
                                                            <span className="block font-bold text-slate-800">{reason.title}</span>
                                                            <span className="text-xs text-slate-500">{reason.desc}</span>
                                                        </div>
                                                    </label>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="mt-4">
                                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{tx.extraDetails}</label>
                                            <textarea rows="3" value={formData.extraDetails} onChange={e => setFormData({ ...formData, extraDetails: e.target.value })} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" placeholder={tx.extraPlaceholder}></textarea>
                                        </div>

                                        <div className="pt-4 flex flex-col md:flex-row gap-4">
                                            <button type="button" onClick={() => handleNextStep(3)} className="px-6 py-3 bg-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-300 w-full md:w-auto flex items-center justify-center gap-2">
                                                <ChevronLeft size={16} /> {tx.back}
                                            </button>
                                            <button type="button" onClick={generateLetter} className="flex-1 px-8 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 shadow-lg shadow-green-100 transition">
                                                {tx.generateBtn}
                                            </button>
                                        </div>
                                    </div>
                                )}

                            </form>
                        </div>
                    </div>
                )}

                {/* SECTION: FINAL LETTER VIEW */}
                {activeSection === 'letter' && (
                    <div className="animate-in fade-in duration-300">
                        <div className="no-print flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                            <button onClick={() => setActiveSection('generator')} className="text-slate-500 hover:text-slate-800 flex items-center gap-1 font-medium bg-white px-4 py-2 rounded-lg border border-slate-200 w-full md:w-auto justify-center">
                                <ChevronLeft size={16} />
                                {tx.editInfo}
                            </button>
                            <button onClick={() => window.print()} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 flex items-center justify-center gap-2 w-full md:w-auto shadow-sm">
                                <Printer size={18} />
                                {tx.printSave}
                            </button>
                        </div>

                        <div className="bg-white p-8 md:p-12 shadow-xl border border-slate-100 rounded-xl print:shadow-none print:border-none print:p-0">
                            <div className="text-slate-900 whitespace-pre-wrap leading-relaxed text-sm md:text-base font-serif">
                                {`${tx.letter.date}: ${today}

${tx.letter.to}: ${formData.contactName || "Principal / ESE Specialist"}
${tx.letter.school}: ${formData.schoolName}

${tx.letter.from}: ${formData.parentName}
${tx.letter.student}: ${formData.studentName} (${tx.letter.grade}: ${formData.studentGrade || "N/A"})
${tx.letter.dob}: ${formData.studentDob || "N/A"}

${tx.letter.subject} ${requestTypeDisplay.toUpperCase()}

${tx.letter.dear} ${formData.contactName || "Principal / ESE Specialist"},

${tx.letter.p1} ${requestTypeDisplay} ${tx.letter.p1b} ${formData.studentName}. 

${tx.letter.p2}
${formData.reasons.length > 0 ? `\n${tx.letter.reasonsHead}\n${formData.reasons.map(r => `• ${reasonMap[r] || r}`).join('\n')}\n` : ''}${formData.extraDetails ? `\n${tx.letter.extraHead}\n"${formData.extraDetails}"\n` : ''}
${isEval ? tx.letter.evalSpecific : tx.letter.mtssSpecific}

${tx.letter.p3} 

${tx.letter.p4}

${tx.letter.sincerely},

___________________________________
${formData.parentName}
${tx.letter.phone}: ${formData.parentPhone}
${tx.letter.email}: ${formData.parentEmail}`}
                            </div>
                        </div>
                    </div>
                )}

            </main>

            {/* Custom Toast */}
            <div className={`fixed bottom-4 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-full text-sm font-semibold transition-opacity duration-300 pointer-events-none z-50 shadow-xl ${toastMsg ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                {toastMsg}
            </div>

        </div>
    );
}
