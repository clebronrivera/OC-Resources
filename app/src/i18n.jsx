import React, { createContext, useContext, useState } from 'react';

export const LanguageContext = createContext();

export function LanguageProvider({ children }) {
    const [lang, setLang] = useState('en');
    const toggle = () => setLang(l => l === 'en' ? 'es' : 'en');
    return (
        <LanguageContext.Provider value={{ lang, toggle }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLang() {
    return useContext(LanguageContext);
}

// ─── All UI text ────────────────────────────────────────────────────────────

export const t = {
    en: {
        // Nav
        nav: {
            directory: 'Resource Directory',
            milestones: 'Milestone Guide',
            advocacy: 'IEP & 504 Guide',
            crisis: 'Crisis Protocol',
            support: 'Getting Support',
            rights: 'Parent Rights Portal',
            langBtn: 'Español',
        },
        // Footer
        footer: {
            contact: 'For corrections, updates, or questions, please contact:',
        },
        // ResourceDirectory
        dir: {
            pageTitle: 'Florida Family Resource Guide',
            pageSubtitle: 'Comprehensive System Analysis & Community Support Directory',
            printBtn: 'Print Complete Guide',
            insightsTitle: 'System Analysis Insights',
            insightHealthTitle: 'Health Infrastructure',
            insightHealthBody: 'The 4-tier KidCare system (Medicaid, MediKids, Healthy Kids, CMS) ensures a continuous "medical home" regardless of household income or employment status shifts.',
            insightBehaviorTitle: 'Behavioral Resilience',
            insightBehaviorBody: 'CAT Teams provide intensive in-home support for youth ages 11-21, prioritizing community-based care over high-cost residential treatment centers.',
            insightEconTitle: 'Economic Stability',
            insightEconBody: 'The 2026 Tax Landscape highlights the retroactive Enhanced Child Tax Credit ($2,200/child) and ACTC ($1,700/child) as critical liquidity injections for families.',
            categories: {
                'All': 'All',
                'Health & Wellness': 'Health & Wellness',
                'Mental Health': 'Mental Health',
                'Education & Special Needs': 'Education & Special Needs',
                'Food & Nutrition': 'Food & Nutrition',
                'Financial & Crisis Aid': 'Financial & Crisis Aid',
                'Community & Recreation': 'Community & Recreation',
            },
            resources: [
                { name: 'Florida KidCare', tag: 'Health Insurance Portal', desc: 'Consolidated portal for Medicaid, MediKids, Healthy Kids, and CMS. Enrollment is open year-round and does not affect parental immigration status.' },
                { name: 'CMS Managed Care Plan', tag: 'Chronic / Complex Care', desc: 'Specialized care coordination for children with serious or long-term physical/developmental conditions to ensure they remain school-ready.' },
                { name: 'Nemours Ginsburg Institute', tag: "Nemours Children's Health", desc: 'Addresses social determinants of health like nutrition and literacy. Partners with Boys & Girls Clubs to improve pediatric health equity.' },
                { name: 'Healthy Families Florida', tag: 'Home-Visiting Program', desc: 'A community-based, voluntary home-visiting program proven to prevent child abuse and neglect by improving family self-sufficiency and child health.' },
                { name: 'CHC of Central Florida', tag: 'Pediatric & Dental Care', desc: 'Community health centers providing primary care on a sliding scale for families whose income is near the Medicaid threshold.' },
                { name: 'CAT Teams', tag: 'Community Action Treatment', desc: 'In-home, multidisciplinary teams for youth (11-21) with serious behavioral health conditions. Focuses on keeping children in their home and school environments.' },
                { name: 'NAMI Greater Orlando', tag: 'Support & Psychoeducation', desc: 'Offers "NAMI Basics" and "Family-to-Family" classes for parents of youth experiencing mental health symptoms. Reduces isolation and empowers advocates.' },
                { name: 'FES-UA (Step Up)', tag: 'Unique Abilities Scholarship', desc: 'Education Savings Account (average $10k/yr) for children with disabilities. Can fund private school, specialized tutoring, or therapy materials.' },
                { name: 'OCPS McKinney-Vento', tag: 'Housing Instability Support', desc: 'Coordinates services for students experiencing homelessness, ensuring they have the supplies, clothing, and transportation to stay in their "school of origin."' },
                { name: 'ELC Warmline', tag: 'VPK Inclusion Support', desc: 'Supports VPK providers and families in including children with disabilities and special health care needs in early learning environments.' },
                { name: 'FDLRS / Child Find', tag: 'Diagnostic Screenings', desc: 'Screens and evaluates children (ages 3-21) for suspected disabilities. Connects families with local OCPS Exceptional Student Education (ESE) services.' },
                { name: 'Title I, Part A', tag: 'Academic Equity Funding', desc: 'Largest federal aid program for schools with high concentrations of low-income families. Funds tutoring, literacy training, and family engagement plans.' },
                { name: 'SUN Bucks', tag: 'Summer EBT Benefits', desc: 'Funds provided to eligible families during the summer when school meals are not in session. Automatically issued to most SNAP/Medicaid families.' },
                { name: 'USDA Hunger Hotline', tag: 'Emergency Meal Search', desc: 'A national hotline that connects families with local food banks, meal sites, and emergency food assistance programs in their ZIP code.' },
                { name: 'Second Harvest', tag: 'Regional Food Bank', desc: 'The central distribution hub for food pantries in Meadow Woods and Taft. Provides emergency groceries to families in immediate need.' },
                { name: 'A Gift For Teaching', tag: 'Supplies & Supplies', desc: 'Provides free school supplies and backpacks to students whose families are experiencing severe financial hardship.' },
                { name: 'Crisis Assistance (CAP)', tag: 'Emergency Financial Relief', desc: 'Assistance for rent or utilities following an "unforeseen event" (medical crisis/job loss) within the last 30-60 days.' },
                { name: 'LIHEAP', tag: 'Energy Bill Assistance', desc: 'Assists families at 150% of FPL with home cooling/heating costs. The application portal opens typically on Monday mornings.' },
                { name: 'ACCESS Florida', tag: 'SNAP / TCA / Medicaid', desc: 'The state digital portal to apply for Food Assistance (SNAP) and Temporary Cash Assistance (TCA/TANF).' },
                { name: 'IRS VITA Program', tag: 'Free Tax Preparation', desc: 'Free tax prep for households earning <$69k. Vital for claiming the OBBBA Child Tax Credit ($2,200) and EITC refunds.' },
                { name: 'Taft Neighborhood Center', tag: 'NCF One-Stop Shop', desc: 'Collaborative hub near Meadow Woods providing nursing consults, employment skills training, and intergenerational family support.' },
                { name: '4C Florida', tag: 'Child Care Resources', desc: 'Community Coordinated Care for Children. Offers childcare referrals, parent training, and financial assistance coordination.' },
                { name: 'Meadow Woods Rec Center', tag: 'Youth Fitness & Parks', desc: 'Offers free Youth Fitness Memberships (ages 8-17), gymnasium access, and host site for youth sports like TNBA Magic basketball.' },
            ],
        },
        // DevelopmentalGuide
        dev: {
            pageTitle: 'Developmental Milestone\n& Evaluation Guide',
            pageSubtitle: 'For Parents of Infants and Toddlers in Florida — navigate the evaluation pipeline if you suspect your child is not meeting typical milestones.',
            redFlagsTitle: 'Early Red Flags',
            redFlagsSubtitle: 'Birth to 3 Years — observe these behaviors and note them for your pediatrician',
            pipelineTitle: 'The Florida Referral Pipeline',
            processLabel: 'Process',
            outcomeLabel: 'Outcome',
            by: 'By',
            milestones: [
                {
                    age: '6 Months',
                    flags: ['Does not follow moving objects with eyes', 'Shows no affection to caregivers', 'Does not respond to sounds around them'],
                },
                {
                    age: '12 Months',
                    flags: ['Does not crawl or stand with support', 'Does not say single words like "mama" or "dada"', 'Does not gesture (wave, point, reach)'],
                },
                {
                    age: '18 Months',
                    flags: ['Does not walk independently', 'Does not point to show things to others', 'Does not use at least 6 words'],
                },
                {
                    age: '24 Months',
                    flags: ['Does not use two-word phrases (e.g., "big dog")', 'Does not follow simple two-step instructions', 'Is not imitating actions or words'],
                },
            ],
            pipeline: [
                {
                    range: 'Birth – 36 Months',
                    entity: 'Florida Early Steps',
                    law: 'IDEA Part C',
                    process: ['Referral submitted', 'Service Coordinator assigned', 'Evaluation completed within 45 days'],
                    outcome: 'Individualized Family Support Plan (IFSP)',
                },
                {
                    range: '3 – 21 Years',
                    entity: 'FDLRS / Child Find (OCPS)',
                    law: 'IDEA Part B',
                    process: ['Child Find screening', 'Full evaluation team convened', 'Eligibility determination'],
                    outcome: 'Individual Educational Plan (IEP)',
                },
            ],
        },
        // GettingSupportAtSchool
        sup: {
            pageTitle: 'Getting Support at School',
            pageSubtitle: 'Preparing for the Evaluation',
            prepSubtitle: 'Check each item as you prepare',
            legalNote: '⚡ Legal Right: You can submit a written evaluation request at any time. The school district cannot "wait and see" indefinitely under IDEA.',
            prepSteps: [
                { label: 'Keep a Log', detail: 'Document specific dates and behaviors with timestamps.' },
                { label: 'Gather Medical Records', detail: 'Have your pediatrician provide a written statement of concern.' },
                { label: 'Know Your Rights', detail: 'You have the legal right to request an evaluation in writing at any time — the district cannot "wait and see" indefinitely.' },
            ],
        },
        // AdvocacyGuide
        adv: {
            pageTitle: 'Parent Advocacy Guide',
            pageSubtitle: 'Navigating IEPs and 504 Plans in OCPS — empowering Meadow Woods families to secure the Free Appropriate Public Education their child is legally entitled to.',
            compTitle: 'IEP vs. 504 Plan — What\'s the Difference?',
            compSubtitle: 'Understanding which plan applies to your child is the first step',
            colCriteria: 'Criteria',
            colIEP: 'IEP',
            col504: '504 Plan',
            strategyTitle: 'Meeting Strategy — Step by Step',
            stepOf: 'Step',
            of3: 'of 3',
            keyResource: 'Key Resource',
            fesTitle: 'FES-UA Scholarship',
            fesBody: "If the public school cannot adequately meet your child's needs after the IEP process, the Family Empowerment Scholarship for Unique Abilities provides state education funds (~$10,000/yr average) that you can use for private school, specialized tutoring, or therapy materials.",
            comparison: [
                { label: 'Who qualifies?', iep: 'Children who need specialized instruction due to a qualifying disability', plan504: 'Children with disabilities that substantially limit a major life activity (broader eligibility)' },
                { label: 'What it provides', iep: 'Specially designed instruction, individualized goals, and progress tracking', plan504: 'Accommodations and modifications — but NOT a specialized curriculum' },
                { label: 'Legal foundation', iep: 'IDEA (Individuals with Disabilities Education Act)', plan504: 'Section 504 of the Rehabilitation Act of 1973' },
                { label: 'Examples', iep: 'Pull-out reading support, modified assignments, speech therapy', plan504: 'Extended time, preferential seating, having tests read aloud' },
                { label: 'Who wrote it?', iep: 'Multidisciplinary IEP team (parents, teachers, specialists, admin)', plan504: '504 Team — typically more school-driven; parents included' },
            ],
            phases: [
                {
                    phase: 'Before the Meeting',
                    steps: [
                        { title: 'Request the Draft Early', detail: 'You are entitled to a copy of draft IEP or evaluation results at least 48 hours before the meeting.' },
                        { title: 'Bring a Partner', detail: 'You are allowed to bring a friend, family member, advocate, or translator. You do NOT have to attend alone.' },
                        { title: 'Write Your Concerns', detail: 'Prepare a "Parental Input Statement." Schools must include it word-for-word in the official document.' },
                    ],
                },
                {
                    phase: 'During the Meeting',
                    steps: [
                        { title: 'Ask for Plain Language', detail: 'If the school uses jargon (MTSS, LEA, BIP), ask them to explain every acronym clearly.' },
                        { title: 'Know the Right to Know', detail: 'Under Title I, you have the right to know the qualifications of every staff member working with your child.' },
                        { title: 'Redirect Budget Talk', detail: 'If the conversation shifts to school budget or staffing, bring it back: "What does my child specifically need to succeed?"' },
                    ],
                },
                {
                    phase: 'After the Meeting',
                    steps: [
                        { title: 'Track Data-Based Progress', detail: 'Ensure you receive progress reports as often as non-disabled students (typically quarterly).' },
                        { title: 'Explore FES-UA Scholarship', detail: "If the public school cannot meet your child's needs, the Family Empowerment Scholarship for Unique Abilities provides state funds for private school or specialized therapies." },
                        { title: 'Keep All Documents', detail: 'File every IEP, evaluation, and meeting note. You may need them for future re-evaluations or disputes.' },
                    ],
                },
            ],
        },
        // CrisisProtocol
        crisis: {
            pageTitle: 'Emergency Crisis Protocol',
            pageSubtitle: 'Immediate Financial & Utility Relief for Meadow Woods / Orange County families facing eviction, shut-off, or food shortage.',
            orderNote: 'Follow these steps in order — time matters',
            tapCall: 'Tap to Call',
            phasePlanTitle: '3-Phase Response Plan',
            phaseLabel: 'Phase',
            actionLabel: 'action',
            actionsLabel: 'actions',
            warningTitle: 'Critical Reminder: Do Not Wait on Legal Notices',
            warningBody: 'An eviction summons has a strict legal timeline. Contacting Legal Aid Society of the OCBA (407) 841-8310 the same day you receive a summons dramatically improves outcomes. Do not wait for the sheriff\'s notice.',
            printBtn: 'Print Protocol',
            quickDials: [
                { label: '2-1-1', sublabel: 'United Way Crisis Line' },
                { label: 'CAP', sublabel: 'Emergency Rent/Utility Aid' },
                { label: 'Legal Aid', sublabel: 'Eviction Legal Help' },
                { label: 'SNAP', sublabel: 'Food Assistance Hotline' },
            ],
            phases: [
                {
                    timeframe: '24 Hours',
                    title: 'Immediate Stability',
                    steps: [
                        { action: 'Dial 2-1-1', detail: 'Heart of Florida United Way. Ask for "Crisis Assistance" agencies currently accepting applications in ZIP code 32824.', callout: '2-1-1', calloutLabel: 'Call Now' },
                        { action: 'Apply for SNAP Immediately', detail: 'Log into the MyACCESS Florida portal. A SNAP application often triggers eligibility for other crisis programs.', callout: 'myflorida.com', calloutLabel: 'Online Portal' },
                        { action: 'Contact Your Utility Provider', detail: 'Call OUC or Duke Energy directly. Inform them you are seeking "LIHEAP" assistance — this can place a temporary hold on a disconnect notice.', callout: '(407) 423-9100', calloutLabel: 'OUC' },
                    ],
                },
                {
                    timeframe: '48 Hours',
                    title: 'Localized Intervention',
                    steps: [
                        { action: 'Visit Taft Neighborhood Center (NCF)', detail: 'Ask for a Case Manager. They coordinate multiple services — nursing, clothing, food — in a single visit.', callout: '9450 S. Orange Ave', calloutLabel: 'Location' },
                        { action: 'Apply to Orange County CAP', detail: 'Prepare documentation of an Unforeseen Event (hospital bill, car repair receipt) from the last 60 days — required for emergency rent/utility funds.', callout: '(407) 836-9333', calloutLabel: 'CAP Office' },
                    ],
                },
                {
                    timeframe: 'Long-Term',
                    title: 'Legal & Long-Term Protection',
                    steps: [
                        { action: 'Contact Legal Aid Society — Do Not Wait', detail: 'If you have received an eviction summons, contact Legal Aid Society of the OCBA immediately. Do NOT wait for the sheriff to arrive.', callout: '(407) 841-8310', calloutLabel: 'Legal Aid' },
                        { action: 'McKinney-Vento — Notify the School', detail: "If you lose permanent housing, notify your child's school. McKinney-Vento ensures your child stays enrolled, receives free lunch, and gets transportation — regardless of where you're temporarily staying.", callout: '(407) 317-3200', calloutLabel: 'OCPS Office' },
                    ],
                },
            ],
        },
        rights: {
            pageTitle: 'Florida Parent MTSS & Evaluation Rights',
            navGuide: 'The Guide',
            navCreate: 'Create Letter',
            guideTitle: 'Understanding MTSS & Your Rights',
            guideIntro: 'In Florida, schools use the **Multi-Tiered System of Supports (MTSS)** to help students who struggle. It is your right to know how this affects your child and when you can step in.',
            tier1: { title: 'Tier 1', desc: 'General classroom instruction for every student.' },
            tier2: { title: 'Tier 2', desc: 'Small group targeted help (e.g., extra reading time).' },
            tier3: { title: 'Tier 3', desc: 'One-on-one or highly intensive support.' },
            lawTitle: 'Florida Law: Rule 6A-6.0331',
            lawDesc: 'This rule states that schools must involve you in the "data-based problem-solving process." Most importantly: MTSS cannot be used to delay or deny an evaluation for a disability.',
            ruleTitle: 'The "20-Day Rule"',
            ruleDesc: 'Once you request an evaluation in writing, the school has 20 school days to either give you a consent form to sign or explain in writing (Prior Written Notice) why they are saying no.',
            infoTitle: 'Your Right to Clear Information',
            infoDesc: 'The school must provide information in a way you understand. If the graphs or data don\'t make sense, you have the right to ask for a meeting to have them explained.',
            startBtn: 'Start Your Request Letter',

            genTitle: 'Request Generator',
            step1: 'Let\'s start with basic contact info',
            parentName: 'Your Name',
            parentPhone: 'Phone Number',
            parentEmail: 'Email Address',
            nextStep: 'Next Step',
            back: 'Back',

            step2: 'About the student',
            studentName: 'Student\'s Full Name',
            studentDob: 'Student\'s Date of Birth',
            schoolName: 'School Name',
            studentGrade: 'Grade Level',
            contactName: 'Principal or ESE Contact Name',

            step3: 'What type of request are you making?',
            typeMtss: 'MTSS / Data Review Meeting',
            typeMtssDesc: '"I want to sit down and see the charts/data on how my child is responding to extra help."',
            typeEval: 'Full ESE Evaluation Request',
            typeEvalDesc: '"I suspect a disability and want a formal test for an IEP or 504 Plan."',

            step4: 'Why are you making this request?',
            step4Sub: 'Check all that apply. These will be included in your letter.',
            reason1: 'Academic Concerns',
            reason1Desc: 'Example: Student is reading below grade level, fails spelling tests despite studying, or struggles to finish math work.',
            reason2: 'Behavioral or Emotional Concerns',
            reason2Desc: 'Example: High anxiety about coming to school, frequent emotional outbursts, or difficulty paying attention.',
            reason3: 'Lack of Progress',
            reason3Desc: 'Example: My child has been in Tier 2/3 for months but the gap between them and their peers isn\'t closing.',
            reason4: 'Suspected Disability / Diagnosis',
            reason4Desc: 'Example: I suspect my child has Dyslexia or ADHD, or a doctor has provided a diagnosis.',
            extraDetails: 'Additional details (Optional)',
            extraPlaceholder: 'Provide any specific observations or data points here...',
            generateBtn: 'Generate My Letter',

            toastError: 'Please complete the Parent Name, Student Name, and School Name.',

            editInfo: 'Edit Information',
            printSave: 'Print / Save as PDF',

            letter: {
                date: 'Date',
                to: 'To',
                school: 'School',
                from: 'From',
                student: 'Student',
                grade: 'Grade',
                dob: 'DOB',
                subject: 'SUBJECT: FORMAL WRITTEN REQUEST FOR',
                dear: 'Dear',
                p1: 'I am writing to formally request a',
                p1b: 'for my child,',
                p2: 'Pursuant to Florida Administrative Code Rule 6A-6.0331 and the Parents\' Bill of Rights (Chapter 1014, F.S.), I am exercising my right to ensure my child is receiving appropriate educational support and to determine if a disability is impacting their learning.',
                reasonsHead: 'I am making this request due to the following concerns:',
                extraHead: 'Additional Information Provided:',
                evalSpecific: 'I understand that under Florida law, the school district has twenty (20) school days from the date of this written request to either provide me with a consent form for evaluation or provide me with Prior Written Notice explaining the refusal to evaluate.',
                mtssSpecific: 'I am requesting that this meeting occur within a reasonable timeframe (within the next 10 school days) and that the MTSS team provide me with clear, graphical progress monitoring data that compares my child\'s performance to their same-grade peers.',
                p3: 'Please contact me within three (3) business days to confirm receipt of this letter and to discuss next steps or scheduling.',
                p4: 'Thank you for your partnership in my child\'s education.',
                sincerely: 'Sincerely',
                phone: 'Phone',
                email: 'Email',
            }
        },
    },

    // ──────────────────────────── ESPAÑOL ────────────────────────────────────
    es: {
        nav: {
            directory: 'Directorio de Recursos',
            milestones: 'Guía de Hitos',
            advocacy: 'Guía IEP y 504',
            crisis: 'Protocolo de Crisis',
            support: 'Obtener Apoyo',
            rights: 'Portal de Derechos',
            langBtn: 'English',
        },
        footer: {
            contact: 'Para correcciones, actualizaciones o preguntas, comuníquese con:',
        },
        dir: {
            pageTitle: 'Guía de Recursos para Familias de Florida',
            pageSubtitle: 'Análisis Integral del Sistema y Directorio de Apoyo Comunitario',
            printBtn: 'Imprimir Guía Completa',
            insightsTitle: 'Perspectivas del Análisis del Sistema',
            insightHealthTitle: 'Infraestructura de Salud',
            insightHealthBody: 'El sistema KidCare de 4 niveles (Medicaid, MediKids, Healthy Kids, CMS) garantiza un "hogar médico" continuo sin importar los cambios en el ingreso familiar o el empleo.',
            insightBehaviorTitle: 'Resiliencia del Comportamiento',
            insightBehaviorBody: 'Los Equipos CAT brindan apoyo intensivo en el hogar para jóvenes de 11 a 21 años, priorizando la atención comunitaria sobre los costosos centros de tratamiento residencial.',
            insightEconTitle: 'Estabilidad Económica',
            insightEconBody: 'El panorama fiscal de 2026 destaca el Crédito Tributario por Hijos retroactivo mejorado ($2,200/hijo) y el ACTC ($1,700/hijo) como inyecciones de liquidez críticas para las familias.',
            categories: {
                'All': 'Todos',
                'Health & Wellness': 'Salud y Bienestar',
                'Mental Health': 'Salud Mental',
                'Education & Special Needs': 'Educación y Necesidades Especiales',
                'Food & Nutrition': 'Alimentación y Nutrición',
                'Financial & Crisis Aid': 'Ayuda Financiera y de Crisis',
                'Community & Recreation': 'Comunidad y Recreación',
            },
            resources: [
                { name: 'Florida KidCare', tag: 'Portal de Seguro Médico', desc: 'Portal consolidado para Medicaid, MediKids, Healthy Kids y CMS. La inscripción está abierta todo el año y no afecta el estatus migratorio de los padres.' },
                { name: 'CMS Plan de Atención Administrada', tag: 'Atención Crónica / Compleja', desc: 'Coordinación especializada para niños con condiciones físicas o del desarrollo graves o a largo plazo, garantizando que estén listos para la escuela.' },
                { name: 'Instituto Nemours Ginsburg', tag: "Salud Infantil Nemours", desc: 'Aborda determinantes sociales de la salud como nutrición y alfabetización. Se asocia con Boys & Girls Clubs para mejorar la equidad en la salud pediátrica.' },
                { name: 'Healthy Families Florida', tag: 'Programa de Visitas al Hogar', desc: 'Programa voluntario comunitario de visitas al hogar que previene el abuso y la negligencia infantil mejorando la autosuficiencia familiar y la salud del niño.' },
                { name: 'CHC de Florida Central', tag: 'Atención Pediátrica y Dental', desc: 'Centros de salud comunitaria que brindan atención primaria en escala variable para familias con ingresos cercanos al umbral de Medicaid.' },
                { name: 'Equipos CAT', tag: 'Tratamiento de Acción Comunitaria', desc: 'Equipos multidisciplinarios en el hogar para jóvenes (11-21) con condiciones graves de salud conductual, priorizando mantenerlos en su hogar y escuela.' },
                { name: 'NAMI Greater Orlando', tag: 'Apoyo y Psicoeducación', desc: 'Ofrece clases "NAMI Básico" y "De Familia a Familia" para padres de jóvenes con síntomas de salud mental. Reduce el aislamiento y empodera a los defensores.' },
                { name: 'FES-UA (Step Up)', tag: 'Beca para Habilidades Únicas', desc: 'Cuenta de Ahorros para la Educación (promedio $10k/año) para niños con discapacidades. Puede financiar escuela privada, tutoría especializada o materiales terapéuticos.' },
                { name: 'OCPS McKinney-Vento', tag: 'Apoyo por Inestabilidad de Vivienda', desc: 'Coordina servicios para estudiantes sin hogar, asegurando que tengan materiales, ropa y transporte para permanecer en su "escuela de origen".' },
                { name: 'Línea de Ayuda ELC', tag: 'Apoyo de Inclusión VPK', desc: 'Apoya a proveedores VPK y familias para incluir niños con discapacidades y necesidades especiales de salud en entornos de aprendizaje temprano.' },
                { name: 'FDLRS / Child Find', tag: 'Evaluaciones Diagnósticas', desc: 'Examina y evalúa a niños (3-21 años) con posibles discapacidades. Conecta a las familias con los servicios ESE locales de OCPS.' },
                { name: 'Título I, Parte A', tag: 'Financiamiento de Equidad Académica', desc: 'El mayor programa de ayuda federal para escuelas con alta concentración de familias de bajos ingresos. Financia tutoría, alfabetización y planes de participación familiar.' },
                { name: 'SUN Bucks', tag: 'Beneficios EBT de Verano', desc: 'Fondos para familias elegibles durante el verano cuando no hay comidas escolares. Se emiten automáticamente a la mayoría de las familias de SNAP/Medicaid.' },
                { name: 'Línea de Hambre USDA', tag: 'Búsqueda de Comidas de Emergencia', desc: 'Línea nacional que conecta a las familias con bancos de alimentos locales, sitios de comidas y programas de asistencia alimentaria de emergencia en su código postal.' },
                { name: 'Second Harvest', tag: 'Banco de Alimentos Regional', desc: 'El centro de distribución principal para despensas de alimentos en Meadow Woods y Taft. Provee comestibles de emergencia a familias en necesidad inmediata.' },
                { name: 'A Gift For Teaching', tag: 'Materiales y Útiles', desc: 'Provee útiles escolares y mochilas gratis a estudiantes cuyas familias enfrentan dificultades financieras graves.' },
                { name: 'Asistencia de Crisis (CAP)', tag: 'Ayuda Financiera de Emergencia', desc: 'Ayuda para renta o servicios públicos tras un "evento imprevisto" (crisis médica/pérdida de empleo) en los últimos 30-60 días.' },
                { name: 'LIHEAP', tag: 'Ayuda para la Factura de Energía', desc: 'Ayuda a familias al 150% del FPL con costos de refrigeración/calefacción. El portal de solicitud abre típicamente los lunes por la mañana.' },
                { name: 'ACCESS Florida', tag: 'SNAP / TCA / Medicaid', desc: 'El portal digital estatal para solicitar Asistencia Alimentaria (SNAP) y Asistencia en Efectivo Temporal (TCA/TANF).' },
                { name: 'Programa IRS VITA', tag: 'Preparación de Impuestos Gratuita', desc: 'Preparación de impuestos gratis para hogares con ingresos <$69k. Esencial para reclamar el Crédito Tributario por Hijos OBBBA ($2,200) y reembolsos EITC.' },
                { name: 'Centro Vecinal de Taft', tag: 'Centro Integral NCF', desc: 'Centro colaborativo cerca de Meadow Woods con consultas de enfermería, capacitación en habilidades laborales y apoyo familiar intergeneracional.' },
                { name: '4C Florida', tag: 'Recursos de Cuidado Infantil', desc: 'Atención Coordinada Comunitaria para Niños. Ofrece referencias de cuidado, capacitación para padres y coordinación de asistencia financiera.' },
                { name: 'Centro Recreativo Meadow Woods', tag: 'Deportes y Parques Juveniles', desc: 'Ofrece Membresías de Fitness Juvenil gratuitas (8-17 años), acceso al gimnasio y sede de deportes juveniles como el baloncesto TNBA Magic.' },
            ],
        },
        dev: {
            pageTitle: 'Guía de Hitos del Desarrollo\ny Evaluación',
            pageSubtitle: 'Para Padres de Bebés y Niños Pequeños en Florida — navegue el proceso de evaluación si sospecha que su hijo no está alcanzando los hitos típicos.',
            redFlagsTitle: 'Señales de Alerta Tempranas',
            redFlagsSubtitle: 'Del Nacimiento a los 3 Años — observe estas conductas y coméntelas con su pediatra',
            pipelineTitle: 'El Proceso de Referidos de Florida',
            processLabel: 'Proceso',
            outcomeLabel: 'Resultado',
            by: 'A los',
            milestones: [
                {
                    age: '6 Meses',
                    flags: ['No sigue objetos en movimiento con los ojos', 'No muestra afecto a sus cuidadores', 'No responde a los sonidos a su alrededor'],
                },
                {
                    age: '12 Meses',
                    flags: ['No gatea ni se para con apoyo', 'No dice palabras como "mamá" o "papá"', 'No hace gestos (saludar, señalar, estirar los brazos)'],
                },
                {
                    age: '18 Meses',
                    flags: ['No camina de forma independiente', 'No señala para mostrar cosas a otros', 'No usa al menos 6 palabras'],
                },
                {
                    age: '24 Meses',
                    flags: ['No usa frases de dos palabras (ej. "perro grande")', 'No sigue instrucciones simples de dos pasos', 'No imita acciones ni palabras'],
                },
            ],
            pipeline: [
                {
                    range: 'Nacimiento – 36 Meses',
                    entity: 'Florida Early Steps',
                    law: 'IDEA Parte C',
                    process: ['Referido enviado', 'Coordinador de servicios asignado', 'Evaluación completada en 45 días'],
                    outcome: 'Plan de Apoyo Familiar Individualizado (IFSP)',
                },
                {
                    range: '3 – 21 Años',
                    entity: 'FDLRS / Child Find (OCPS)',
                    law: 'IDEA Parte B',
                    process: ['Cribado de Child Find', 'Equipo de evaluación convocado', 'Determinación de elegibilidad'],
                    outcome: 'Plan Educativo Individual (IEP)',
                },
            ],
        },
        sup: {
            pageTitle: 'Obtener Apoyo en la Escuela',
            pageSubtitle: 'Prepararse para la Evaluación',
            prepSubtitle: 'Marque cada elemento a medida que se prepara',
            legalNote: '⚡ Derecho Legal: Puede presentar una solicitud de evaluación por escrito en cualquier momento. El distrito escolar no puede indefinidamente "esperar y ver" bajo la ley IDEA.',
            prepSteps: [
                { label: 'Lleve un Registro', detail: 'Documente fechas y conductas específicas con marcas de tiempo.' },
                { label: 'Reúna Registros Médicos', detail: 'Pida a su pediatra una declaración escrita de preocupación.' },
                { label: 'Conozca Sus Derechos', detail: 'Tiene el derecho legal de solicitar una evaluación por escrito en cualquier momento — el distrito no puede "esperar y ver" indefinidamente.' },
            ],
        },
        adv: {
            pageTitle: 'Guía de Defensa para Padres',
            pageSubtitle: 'Cómo navegar los Planes IEP y 504 en OCPS — empoderando a las familias de Meadow Woods para asegurar la Educación Pública Gratuita y Apropiada a la que su hijo tiene derecho.',
            compTitle: 'IEP vs. Plan 504 — ¿Cuál es la Diferencia?',
            compSubtitle: 'Entender qué plan aplica a su hijo es el primer paso',
            colCriteria: 'Criterio',
            colIEP: 'IEP',
            col504: 'Plan 504',
            strategyTitle: 'Estrategia para la Reunión — Paso a Paso',
            stepOf: 'Paso',
            of3: 'de 3',
            keyResource: 'Recurso Clave',
            fesTitle: 'Beca FES-UA',
            fesBody: 'Si la escuela pública no puede satisfacer adecuadamente las necesidades de su hijo después del proceso IEP, la Beca de Empoderamiento Familiar para Habilidades Únicas proporciona fondos educativos estatales (~$10,000/año en promedio) que puede usar para escuela privada, tutoría especializada o materiales terapéuticos.',
            comparison: [
                { label: '¿Quién califica?', iep: 'Niños que necesitan instrucción especializada por una discapacidad calificada', plan504: 'Niños con discapacidades que limitan sustancialmente una actividad vital (elegibilidad más amplia)' },
                { label: '¿Qué ofrece?', iep: 'Instrucción especialmente diseñada, metas individualizadas y seguimiento del progreso', plan504: 'Acomodaciones y modificaciones — pero NO un currículo especializado' },
                { label: 'Base legal', iep: 'IDEA (Ley de Educación para Personas con Discapacidades)', plan504: 'Sección 504 de la Ley de Rehabilitación de 1973' },
                { label: 'Ejemplos', iep: 'Apoyo de lectura, tareas modificadas, terapia del habla', plan504: 'Tiempo extendido, asiento preferencial, lectura de exámenes en voz alta' },
                { label: '¿Quién lo elabora?', iep: 'Equipo IEP multidisciplinario (padres, maestros, especialistas, administración)', plan504: 'Equipo 504 — generalmente liderado por la escuela; padres incluidos' },
            ],
            phases: [
                {
                    phase: 'Antes de la Reunión',
                    steps: [
                        { title: 'Solicite el Borrador con Anticipación', detail: 'Tiene derecho a recibir una copia del borrador del IEP o los resultados de evaluación al menos 48 horas antes de la reunión.' },
                        { title: 'Lleve un Acompañante', detail: 'Puede traer un amigo, familiar, defensor o intérprete. NO tiene que asistir solo.' },
                        { title: 'Escriba Sus Inquietudes', detail: 'Prepare una "Declaración de Aportación de los Padres." Las escuelas deben incluirla textualmente en el documento oficial.' },
                    ],
                },
                {
                    phase: 'Durante la Reunión',
                    steps: [
                        { title: 'Pida Lenguaje Sencillo', detail: 'Si la escuela usa jerga (MTSS, LEA, BIP), pida que expliquen cada sigla claramente.' },
                        { title: 'Conozca su Derecho a Saber', detail: 'Bajo el Título I, tiene derecho a conocer las calificaciones de cada miembro del personal que trabaja con su hijo.' },
                        { title: 'Redirija el Tema del Presupuesto', detail: 'Si la conversación se desvía hacia el presupuesto escolar, regrese al tema: "¿Qué necesita específicamente mi hijo para tener éxito?"' },
                    ],
                },
                {
                    phase: 'Después de la Reunión',
                    steps: [
                        { title: 'Monitoree el Progreso Basado en Datos', detail: 'Asegúrese de recibir informes de progreso con la misma frecuencia que los estudiantes sin discapacidad (generalmente trimestral).' },
                        { title: 'Explore la Beca FES-UA', detail: 'Si la escuela pública no puede satisfacer las necesidades de su hijo, la Beca FES-UA provee fondos estatales para escuela privada o terapias especializadas.' },
                        { title: 'Conserve Todos los Documentos', detail: 'Archive cada IEP, evaluación y nota de reunión. Puede necesitarlos para futuras reevaluaciones o disputas.' },
                    ],
                },
            ],
        },
        crisis: {
            pageTitle: 'Protocolo de Crisis de Emergencia',
            pageSubtitle: 'Alivio Financiero y de Servicios Públicos para familias de Meadow Woods / Condado de Orange que enfrentan desalojo, corte de servicios o escasez de alimentos.',
            orderNote: 'Siga estos pasos en orden — el tiempo importa',
            tapCall: 'Toque para Llamar',
            phasePlanTitle: 'Plan de Respuesta en 3 Fases',
            phaseLabel: 'Fase',
            actionLabel: 'acción',
            actionsLabel: 'acciones',
            warningTitle: 'Recordatorio Crítico: No Espere ante Avisos Legales',
            warningBody: 'Una citación de desalojo tiene un plazo legal estricto. Contactar a la Sociedad de Asistencia Legal de la OCBA (407) 841-8310 el mismo día que recibe la citación mejora drásticamente los resultados. No espere al aviso del alguacil.',
            printBtn: 'Imprimir Protocolo',
            quickDials: [
                { label: '2-1-1', sublabel: 'Línea de Crisis United Way' },
                { label: 'CAP', sublabel: 'Ayuda de Emergencia para Renta/Servicios' },
                { label: 'Asistencia Legal', sublabel: 'Ayuda Legal por Desalojo' },
                { label: 'SNAP', sublabel: 'Línea de Asistencia Alimentaria' },
            ],
            phases: [
                {
                    timeframe: '24 Horas',
                    title: 'Estabilidad Inmediata',
                    steps: [
                        { action: 'Marque 2-1-1', detail: 'Heart of Florida United Way. Pida agencias de "Asistencia de Crisis" que acepten solicitudes actualmente en el código postal 32824.', callout: '2-1-1', calloutLabel: 'Llame Ahora' },
                        { action: 'Solicite SNAP de Inmediato', detail: 'Ingrese al portal MyACCESS Florida. Una solicitud de SNAP suele activar elegibilidad para otros programas de crisis.', callout: 'myflorida.com', calloutLabel: 'Portal en Línea' },
                        { action: 'Contacte a su Proveedor de Servicios', detail: 'Llame directamente a OUC o Duke Energy. Informe que está buscando ayuda "LIHEAP" — esto puede suspender temporalmente un aviso de corte.', callout: '(407) 423-9100', calloutLabel: 'OUC' },
                    ],
                },
                {
                    timeframe: '48 Horas',
                    title: 'Intervención Localizada',
                    steps: [
                        { action: 'Visite el Centro Vecinal de Taft (NCF)', detail: 'Pida un Gestor de Casos. Coordinan múltiples servicios — enfermería, ropa, alimentos — en una sola visita.', callout: '9450 S. Orange Ave', calloutLabel: 'Ubicación' },
                        { action: 'Solicite al CAP del Condado de Orange', detail: 'Prepare documentación de un Evento Imprevisto (factura médica, recibo de reparación de auto) de los últimos 60 días — requerido para fondos de emergencia de renta/servicios.', callout: '(407) 836-9333', calloutLabel: 'Oficina CAP' },
                    ],
                },
                {
                    timeframe: 'Largo Plazo',
                    title: 'Protección Legal y a Largo Plazo',
                    steps: [
                        { action: 'Contacte a la Sociedad de Asistencia Legal — No Espere', detail: 'Si recibió una citación de desalojo, contacte a la Sociedad de Asistencia Legal de la OCBA de inmediato. NO espere a que llegue el alguacil.', callout: '(407) 841-8310', calloutLabel: 'Asistencia Legal' },
                        { action: 'McKinney-Vento — Notifique a la Escuela', detail: 'Si pierde su vivienda permanente, notifique a la escuela de su hijo. McKinney-Vento garantiza que su hijo permanezca inscrito, reciba almuerzo gratis y transporte — sin importar dónde se hospede temporalmente.', callout: '(407) 317-3200', calloutLabel: 'Oficina OCPS' },
                    ],
                },
            ],
        },
        rights: {
            pageTitle: 'Derechos de Evaluación y MTSS para Padres de Florida',
            navGuide: 'La Guía',
            navCreate: 'Crear Carta',
            guideTitle: 'Comprendiendo MTSS y Sus Derechos',
            guideIntro: 'En Florida, las escuelas usan el **Sistema de Apoyo de Múltiples Niveles (MTSS)** para ayudar a los estudiantes que tienen dificultades. Es su derecho saber cómo afecta esto a su hijo y cuándo puede intervenir.',
            tier1: { title: 'Nivel 1', desc: 'Instrucción general en el aula para todos.' },
            tier2: { title: 'Nivel 2', desc: 'Ayuda dirigida en grupos pequeños (ej., tiempo extra de lectura).' },
            tier3: { title: 'Nivel 3', desc: 'Apoyo individual o altamente intensivo.' },
            lawTitle: 'Ley de Florida: Regla 6A-6.0331',
            lawDesc: 'Esta regla establece que las escuelas deben involucrarlo en el "proceso de resolución de problemas basado en datos". Lo más importante: MTSS no puede usarse para retrasar o negar una evaluación por discapacidad.',
            ruleTitle: 'La "Regla de los 20 Días"',
            ruleDesc: 'Una vez que solicita una evaluación por escrito, la escuela tiene 20 días escolares para darle un formulario de consentimiento para firmar o explicar por escrito por qué dicen que no.',
            infoTitle: 'Su Derecho a Información Clara',
            infoDesc: 'La escuela debe proporcionar información de una manera que usted entienda. Si las gráficas o datos no tienen sentido, tiene derecho a pedir una reunión para que se las expliquen.',
            startBtn: 'Comenzar su Carta de Solicitud',

            genTitle: 'Generador de Solicitudes',
            step1: 'Comencemos con información de contacto básica',
            parentName: 'Su Nombre',
            parentPhone: 'Número de Teléfono',
            parentEmail: 'Correo Electrónico',
            nextStep: 'Siguiente Paso',
            back: 'Atrás',

            step2: 'Sobre el estudiante',
            studentName: 'Nombre Completo del Estudiante',
            studentDob: 'Fecha de Nacimiento del Estudiante',
            schoolName: 'Nombre de la Escuela',
            studentGrade: 'Grado Escolar',
            contactName: 'Nombre del Director o Contacto de ESE',

            step3: '¿Qué tipo de solicitud está haciendo?',
            typeMtss: 'Reunión de Revisión de Datos / MTSS',
            typeMtssDesc: '"Quiero sentarme y ver las gráficas/datos sobre cómo responde mi hijo a la ayuda extra."',
            typeEval: 'Solicitud de Evaluación ESE Completa',
            typeEvalDesc: '"Sospecho una discapacidad y quiero una prueba formal para un IEP o Plan 504."',

            step4: '¿Por qué hace esta solicitud?',
            step4Sub: 'Marque todas las que apliquen. Se incluirán en su carta.',
            reason1: 'Preocupaciones Académicas',
            reason1Desc: 'Ejemplo: El estudiante lee por debajo de su grado, falla exámenes a pesar de estudiar o batalla con matemáticas.',
            reason2: 'Preocupaciones de Conducta o Emocionales',
            reason2Desc: 'Ejemplo: Alta ansiedad para ir a la escuela, arrebatos emocionales frecuentes o dificultad para poner atención.',
            reason3: 'Falta de Progreso',
            reason3Desc: 'Ejemplo: Mi hijo ha estado en el Nivel 2/3 por meses pero la brecha con sus compañeros no se cierra.',
            reason4: 'Sospecha de Discapacidad / Diagnóstico',
            reason4Desc: 'Ejemplo: Sospecho que mi hijo tiene Dislexia o TDAH, o un médico dio un diagnóstico.',
            extraDetails: 'Detalles adicionales (Opcional)',
            extraPlaceholder: 'Proporcione cualquier observación específica o datos aquí...',
            generateBtn: 'Generar Mi Carta',

            toastError: 'Por favor complete el Nombre del Padre, Nombre del Estudiante y Nombre de la Escuela.',

            editInfo: 'Editar Información',
            printSave: 'Imprimir / Guardar como PDF',

            letter: {
                date: 'Fecha',
                to: 'Para',
                school: 'Escuela',
                from: 'De',
                student: 'Estudiante',
                grade: 'Grado',
                dob: 'Fecha Nac.',
                subject: 'ASUNTO: SOLICITUD ESCRITA FORMAL PARA',
                dear: 'Estimado/a',
                p1: 'Le escribo para solicitar formalmente una',
                p1b: 'para mi hijo/a,',
                p2: 'Conforme a la Regla 6A-6.0331 del Código Administrativo de Florida y la Declaración de Derechos de los Padres (Capítulo 1014, F.S.), estoy ejerciendo mi derecho para asegurar que mi hijo reciba el apoyo educativo adecuado y determinar si una discapacidad está afectando su aprendizaje.',
                reasonsHead: 'Realizo esta solicitud debido a las siguientes preocupaciones:',
                extraHead: 'Información Adicional Proporcionada:',
                evalSpecific: 'Entiendo que bajo la ley de Florida, el distrito escolar tiene veinte (20) días escolares a partir de la fecha de esta solicitud escrita para proporcionarme un formulario de consentimiento para evaluación o proporcionar un Aviso Previo por Escrito explicando la negativa a evaluar.',
                mtssSpecific: 'Solicito que esta reunión ocurra en un plazo razonable (dentro de los próximos 10 días escolares) y que el equipo de MTSS me proporcione datos claros de monitoreo de progreso gráficos que comparen el rendimiento de mi hijo con el de sus compañeros del mismo grado.',
                p3: 'Por favor contácteme dentro de tres (3) días hábiles para confirmar la recepción de esta carta y hablar sobre los siguientes pasos o programación.',
                p4: 'Gracias por su colaboración en la educación de mi hijo.',
                sincerely: 'Atentamente',
                phone: 'Teléfono',
                email: 'Correo',
            }
        }
    },
};
