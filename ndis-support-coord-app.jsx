import { useState, useEffect, useCallback, useRef } from "react";

// ─── Data: Modules, Lessons, Cheat Sheets ───────────────────────────────────
const MODULES = [
  {
    id: "fundamentals",
    icon: "🏛️",
    title: "NDIS Fundamentals",
    color: "#58CC02",
    lessons: [
      {
        id: "f1",
        title: "What is the NDIS?",
        xp: 10,
        cheatSheet: {
          title: "NDIS Overview",
          bullets: [
            "National Disability Insurance Scheme — Australia's national scheme for people with disability",
            "Funded by the Commonwealth & state/territory governments",
            "Administered by the NDIA (National Disability Insurance Agency)",
            "Provides 'reasonable and necessary' supports to ~600,000+ participants",
            "Governed by the NDIS Act 2013 & NDIS Rules",
            "Participants must meet age (< 65), residency & disability/early intervention requirements",
          ],
        },
        questions: [
          { q: "What does NDIS stand for?", options: ["National Disability Insurance Scheme", "National Disability Integration Service", "New Disability Insurance System", "National Disability Income Support"], correct: 0 },
          { q: "Who administers the NDIS?", options: ["Centrelink", "NDIA", "Department of Health", "Medicare"], correct: 1 },
          { q: "What age must a participant be under to access the NDIS?", options: ["70", "60", "65", "55"], correct: 2 },
          { q: "Supports must be considered _____ and necessary.", options: ["Affordable", "Reasonable", "Available", "Preferred"], correct: 1 },
          { q: "The NDIS is governed by which Act?", options: ["Disability Services Act 1986", "NDIS Act 2013", "Social Security Act 1991", "Health Insurance Act 1973"], correct: 1 },
        ],
      },
      {
        id: "f2",
        title: "NDIS Plans Explained",
        xp: 10,
        cheatSheet: {
          title: "Understanding NDIS Plans",
          bullets: [
            "A plan outlines a participant's goals, funded supports & budget",
            "Three support budget categories: Core, Capacity Building, Capital",
            "Core Supports: daily activities, consumables, transport, social/community",
            "Capacity Building: improving independence — 'use it or lose it' per category",
            "Capital: assistive technology, home modifications, SDA",
            "Plans are typically 12–24 months; reviewed or reassessed by the NDIA",
            "Stated supports = flexible within category; Fixed = specific line items",
          ],
        },
        questions: [
          { q: "How many main budget categories are in an NDIS plan?", options: ["2", "3", "4", "5"], correct: 1 },
          { q: "Which budget covers daily personal activities?", options: ["Capital", "Core", "Capacity Building", "Transport"], correct: 1 },
          { q: "Capacity Building funds are:", options: ["Fully flexible", "Use it or lose it per category", "Unlimited", "Only for therapists"], correct: 1 },
          { q: "What does 'Capital' typically fund?", options: ["Transport", "Assistive Technology & home mods", "Daily activities", "Plan management fees"], correct: 1 },
          { q: "Plans are typically reviewed every:", options: ["6 months", "12–24 months", "5 years", "3 months"], correct: 1 },
        ],
      },
      {
        id: "f3",
        title: "Plan Management Types",
        xp: 15,
        cheatSheet: {
          title: "How Plans Are Managed",
          bullets: [
            "Self-managed: participant pays providers & claims reimbursement; most flexibility",
            "Plan-managed: a Plan Manager handles invoices & payments; can use non-registered providers",
            "NDIA-managed (Agency): NDIA pays providers directly; must use registered providers only",
            "A participant can have a mix of management types across categories",
            "Support Coordinators can be funded under any management type",
            "Plan Managers ≠ Support Coordinators — different roles, different line items",
          ],
        },
        questions: [
          { q: "Which management type must use ONLY registered providers?", options: ["Self-managed", "Plan-managed", "NDIA-managed", "All of them"], correct: 2 },
          { q: "Who handles invoices under plan management?", options: ["The participant", "A Plan Manager", "The NDIA", "The Support Coordinator"], correct: 1 },
          { q: "Can a participant mix management types?", options: ["No, never", "Yes", "Only with approval", "Only self + plan managed"], correct: 1 },
          { q: "Self-managed participants have:", options: ["Less flexibility", "The most flexibility", "No provider choice", "Automatic plan management"], correct: 1 },
          { q: "Plan Managers and Support Coordinators are:", options: ["The same role", "Different roles with different line items", "Both unfunded", "Interchangeable"], correct: 1 },
        ],
      },
    ],
  },
  {
    id: "sc-role",
    icon: "🧭",
    title: "SC Role & Levels",
    color: "#1CB0F6",
    lessons: [
      {
        id: "s1",
        title: "What Does an SC Do?",
        xp: 10,
        cheatSheet: {
          title: "Support Coordination Role",
          bullets: [
            "Helps participants understand & implement their NDIS plan",
            "Connects participants to funded supports, mainstream & community services",
            "Builds participant capacity to manage their own supports over time",
            "Coordinates across providers, families & other stakeholders",
            "Monitors plan utilisation & flags under/over-spending",
            "Assists with plan reviews, reports & crisis resolution",
            "Does NOT make decisions for participants — upholds choice & control",
          ],
        },
        questions: [
          { q: "The primary role of an SC is to:", options: ["Make decisions for participants", "Help participants implement their plan", "Pay providers", "Write NDIS plans"], correct: 1 },
          { q: "An SC should help build participant:", options: ["Dependency", "Capacity", "Compliance", "Revenue"], correct: 1 },
          { q: "SCs connect participants to:", options: ["Only NDIS providers", "Funded supports, mainstream & community services", "Only hospitals", "Government offices"], correct: 1 },
          { q: "SC supports the NDIS principle of:", options: ["Provider control", "Choice & control", "Cost saving", "Agency management"], correct: 1 },
          { q: "Monitoring plan utilisation means tracking:", options: ["Provider attendance", "Budget spending patterns", "Staff rosters", "Participant behaviour"], correct: 1 },
        ],
      },
      {
        id: "s2",
        title: "3 Levels of SC",
        xp: 15,
        cheatSheet: {
          title: "Levels of Support Coordination",
          bullets: [
            "Level 1 — Support Connection: short-term help connecting to services; lowest intensity",
            "Level 2 — Support Coordination (most common): ongoing coordination, capacity building, plan monitoring",
            "Level 3 — Specialist Support Coordination: for complex/high-risk situations; requires specialist qualifications",
            "Specialist SC often involves psychosocial disability, justice system, child protection, or homelessness",
            "Price Guide sets max hourly rate for each level — increases each financial year",
            "Level 2 line item: 07_002_0106_6_3; Level 3: 07_004_0106_6_3",
          ],
        },
        questions: [
          { q: "Which level is the most commonly funded?", options: ["Level 1", "Level 2", "Level 3", "Level 4"], correct: 1 },
          { q: "Specialist SC is for:", options: ["Simple plans", "Complex/high-risk situations", "All participants", "Plan management"], correct: 1 },
          { q: "Support Connection (Level 1) is:", options: ["Long-term", "Short-term help connecting to services", "Only for children", "Crisis support"], correct: 1 },
          { q: "Specialist SC often involves:", options: ["Transport only", "Psychosocial disability, justice, homelessness", "Meal preparation", "Equipment"], correct: 1 },
          { q: "SC rates are set by:", options: ["Individual providers", "The NDIS Price Guide", "Participants", "State governments"], correct: 1 },
        ],
      },
    ],
  },
  {
    id: "day-to-day",
    icon: "📋",
    title: "Day-to-Day Operations",
    color: "#FF9600",
    lessons: [
      {
        id: "d1",
        title: "Caseload Management",
        xp: 15,
        cheatSheet: {
          title: "Managing 40 Clients",
          bullets: [
            "Prioritise by risk: RAG rate clients — Red (crisis/complex), Amber (active needs), Green (stable)",
            "Weekly rhythm: Monday = plan reviews due; Tuesday-Thursday = client contacts; Friday = admin & notes",
            "Aim for minimum monthly contact with all clients; fortnightly for Amber; weekly for Red",
            "Use a CRM/tracker (e.g., Sushi, ShiftCare, SupportAbility) to log all contacts",
            "Block 'deep work' time for reports, plan review prep & provider research",
            "Set boundaries: response time expectations in your Service Agreement (e.g., 2 business days)",
            "Budget rule of thumb: divide SC funding by hourly rate = total hours available per plan period",
          ],
        },
        questions: [
          { q: "RAG stands for:", options: ["Rate, Assign, Go", "Red, Amber, Green", "Review, Act, Guide", "Report, Assess, Grade"], correct: 1 },
          { q: "Red-rated clients should be contacted:", options: ["Monthly", "Quarterly", "Weekly", "Annually"], correct: 2 },
          { q: "What should you include in a Service Agreement?", options: ["Response time expectations", "Participant's medical history", "Provider ABNs", "NDIA passwords"], correct: 0 },
          { q: "Green-rated clients are:", options: ["In crisis", "Stable", "Uncontactable", "New"], correct: 1 },
          { q: "To calculate available hours: divide SC funding by:", options: ["Number of goals", "Hourly rate", "12 months", "Number of providers"], correct: 1 },
        ],
      },
      {
        id: "d2",
        title: "Service Agreements",
        xp: 10,
        cheatSheet: {
          title: "Service Agreements Essentials",
          bullets: [
            "A Service Agreement is a contract between provider & participant",
            "Must include: parties, services, cost, schedule, cancellation policy, complaint process",
            "NDIS cancellation policy: short notice = < 2 clear business days",
            "Providers can charge 100% for short-notice cancellations (per Price Guide rules)",
            "SC should help participants understand before they sign",
            "Agreements should reference the NDIS Price Guide rates & line items",
            "Keep copies on file — both SC's agreement AND provider agreements you help set up",
          ],
        },
        questions: [
          { q: "Short notice cancellation is less than:", options: ["24 hours", "2 clear business days", "1 week", "Same day"], correct: 1 },
          { q: "A service agreement must include:", options: ["Only the price", "Parties, services, cost, schedule, cancellation, complaints", "Just signatures", "Provider's tax returns"], correct: 1 },
          { q: "For short notice cancellations, providers can charge:", options: ["50%", "0%", "100%", "75%"], correct: 2 },
          { q: "Who should understand the agreement before signing?", options: ["Only the provider", "The participant", "The NDIA", "Nobody"], correct: 1 },
          { q: "SCs should keep copies of:", options: ["Only their own agreement", "Both their own & provider agreements they helped arrange", "Nothing", "NDIA internal files"], correct: 1 },
        ],
      },
      {
        id: "d3",
        title: "Progress Notes & Reporting",
        xp: 15,
        cheatSheet: {
          title: "Notes & Reporting Best Practice",
          bullets: [
            "SOAP format: Subjective (what client says), Objective (what you observe), Assessment (your analysis), Plan (next steps)",
            "Record EVERY billable contact — phone, email, meeting, research — within 24hrs",
            "Notes must be factual, non-judgmental & demonstrate value of SC",
            "Progress reports due before plan reviews — link outcomes to NDIS goals",
            "Include: goals progress, services accessed, barriers, recommendations for next plan",
            "Store notes securely — comply with Privacy Act 1988 & NDIS Practice Standards",
            "Time tracking is critical: round to nearest unit per Price Guide (currently 0–7 min increments)",
          ],
        },
        questions: [
          { q: "In SOAP, 'S' stands for:", options: ["Summary", "Subjective", "Service", "Standard"], correct: 1 },
          { q: "Billable contacts should be recorded within:", options: ["1 week", "1 month", "24 hours", "At plan review"], correct: 2 },
          { q: "Progress reports should link outcomes to:", options: ["Provider profits", "NDIS goals", "Staff KPIs", "Government targets"], correct: 1 },
          { q: "Notes must comply with:", options: ["Marketing standards", "Privacy Act 1988 & NDIS Practice Standards", "Tax law only", "No specific standards"], correct: 1 },
          { q: "What does the 'P' in SOAP stand for?", options: ["Provider", "Plan (next steps)", "Participant", "Payment"], correct: 1 },
        ],
      },
    ],
  },
  {
    id: "providers",
    icon: "🤝",
    title: "Providers & Services",
    color: "#CE82FF",
    lessons: [
      {
        id: "p1",
        title: "Finding & Vetting Providers",
        xp: 10,
        cheatSheet: {
          title: "Provider Research",
          bullets: [
            "Use the NDIS Provider Finder on the NDIS website for registered providers",
            "Check registration groups match the support type needed",
            "For plan/self-managed: can use unregistered providers — still vet quality & safety",
            "Ask for: ABN, insurance certificates, worker screening, qualifications, references",
            "Consider: location, availability, cultural fit, specialisations, cancellation policies",
            "Build a provider database/directory — your most valuable SC asset",
            "Red flags: no insurance, poor communication, refusing Service Agreements, pressure tactics",
          ],
        },
        questions: [
          { q: "NDIA-managed participants must use:", options: ["Any provider", "Only registered providers", "Only unregistered", "Family members"], correct: 1 },
          { q: "When vetting, always check:", options: ["Social media followers", "ABN, insurance, screening, qualifications", "Their office décor", "Number of staff"], correct: 1 },
          { q: "A provider refusing a Service Agreement is:", options: ["Normal", "A red flag", "Required by NDIS", "Best practice"], correct: 1 },
          { q: "Your provider database is:", options: ["Unnecessary", "Your most valuable SC asset", "The NDIA's responsibility", "Only for registered providers"], correct: 1 },
          { q: "Cultural fit means considering:", options: ["Only language", "Participant's cultural background, values & preferences", "Provider's ethnicity", "Nothing — irrelevant"], correct: 1 },
        ],
      },
      {
        id: "p2",
        title: "Key Support Categories",
        xp: 15,
        cheatSheet: {
          title: "Common Supports You'll Coordinate",
          bullets: [
            "Daily Personal Activities (Core): personal care, community nursing, mealtime assistance",
            "Community Participation (Core): social & recreational activities, day programs",
            "Therapeutic Supports (CB): OT, physio, speech, psychology, behaviour support",
            "Assistance with Daily Life (Core): in-home support, SIL (Supported Independent Living)",
            "Assistive Technology (Capital): low-cost AT, mid-cost, high-cost (quotes required for >$15k)",
            "SDA (Specialist Disability Accommodation): separate to SIL; very specific eligibility",
            "Plan Management (CB): separate to SC; handles financial administration of the plan",
          ],
        },
        questions: [
          { q: "SIL stands for:", options: ["Standard Individual Living", "Supported Independent Living", "Special Intensive Living", "Supported Inclusive Learning"], correct: 1 },
          { q: "AT quotes are typically required for items over:", options: ["$1,000", "$5,000", "$15,000", "$50,000"], correct: 2 },
          { q: "Psychology falls under which category?", options: ["Core", "Capital", "Capacity Building — Therapeutic Supports", "Transport"], correct: 2 },
          { q: "SDA is:", options: ["The same as SIL", "Separate to SIL with specific eligibility", "Available to all participants", "A type of therapy"], correct: 1 },
          { q: "Plan Management handles:", options: ["Support coordination", "Financial administration of the plan", "Therapy bookings", "Transport"], correct: 1 },
        ],
      },
    ],
  },
  {
    id: "crisis",
    icon: "🚨",
    title: "Crisis & Compliance",
    color: "#FF4B4B",
    lessons: [
      {
        id: "c1",
        title: "Crisis & Risk Management",
        xp: 20,
        cheatSheet: {
          title: "Handling Crises",
          bullets: [
            "Always call 000 for immediate danger to life",
            "Know your state's crisis lines: mental health, DV, homelessness (e.g., Lifeline 13 11 14)",
            "Document everything — date, time, who was contacted, outcome",
            "Mandatory reporting: if you suspect abuse/neglect of a person with disability, report to NDIS Commission",
            "NDIS Quality & Safeguards Commission: 1800 035 544 or reportable incident online form",
            "Escalation path: try informal resolution → formal complaint → NDIS Commission → AAT",
            "Have a crisis protocol for each high-risk client — shared with their support network",
          ],
        },
        questions: [
          { q: "For immediate danger, call:", options: ["NDIS Commission", "000", "Your manager", "Lifeline"], correct: 1 },
          { q: "Suspected abuse of a participant must be reported to:", options: ["Police only", "NDIS Quality & Safeguards Commission", "The family", "Centrelink"], correct: 1 },
          { q: "The NDIS Commission phone number is:", options: ["13 11 14", "1800 035 544", "000", "1300 650 172"], correct: 1 },
          { q: "Escalation path starts with:", options: ["AAT", "Informal resolution", "NDIS Commission", "Media"], correct: 1 },
          { q: "High-risk clients should have:", options: ["No special plans", "A crisis protocol shared with their support network", "Restricted services", "Weekly NDIA contact"], correct: 1 },
        ],
      },
      {
        id: "c2",
        title: "NDIS Practice Standards",
        xp: 15,
        cheatSheet: {
          title: "Compliance Essentials",
          bullets: [
            "NDIS Practice Standards apply to all registered providers (& best practice for unregistered)",
            "Core module covers: rights, governance, person-centred supports, risk management, QI, complaints",
            "SC-specific: must demonstrate capacity building, not creating dependency",
            "Conflict of Interest: SC should NOT also deliver other funded supports to the same participant",
            "Worker Screening: all workers need an NDIS Worker Screening Check (or state equivalent)",
            "Code of Conduct applies to ALL workers in the NDIS — registered or not",
            "Records must be kept for minimum 7 years after last service",
          ],
        },
        questions: [
          { q: "The NDIS Code of Conduct applies to:", options: ["Only registered providers", "All NDIS workers — registered or not", "Only SCs", "Only managers"], correct: 1 },
          { q: "SC should NOT also:", options: ["Talk to families", "Deliver other funded supports to the same participant", "Write progress notes", "Attend plan reviews"], correct: 1 },
          { q: "Records must be kept for:", options: ["1 year", "3 years", "7 years after last service", "Forever"], correct: 2 },
          { q: "Worker screening requires:", options: ["A driver's licence", "An NDIS Worker Screening Check", "A university degree", "5 years experience"], correct: 1 },
          { q: "The Core module of Practice Standards covers:", options: ["Only billing", "Rights, governance, person-centred supports, risk, QI, complaints", "Transport rules", "Only therapy standards"], correct: 1 },
        ],
      },
    ],
  },
  {
    id: "advanced",
    icon: "⚡",
    title: "Advanced SC Skills",
    color: "#F5A623",
    lessons: [
      {
        id: "a1",
        title: "Plan Reviews & Reports",
        xp: 20,
        cheatSheet: {
          title: "Nailing Plan Reviews",
          bullets: [
            "Types: scheduled review, participant-requested review (PRR/change of circumstances), NDIA-initiated",
            "Prepare 4–6 weeks before plan end: gather reports, contact providers, update goals",
            "SC Report should include: goals achieved, services used, barriers, evidence of need, recommendations",
            "Use SMART goals: Specific, Measurable, Achievable, Relevant, Time-bound",
            "Include quotes from participant about their experience ('In my own words')",
            "Attach supporting evidence: therapist reports, GP letters, functional assessments",
            "If funding insufficient: document unmet needs clearly with evidence for increase request",
          ],
        },
        questions: [
          { q: "You should start preparing for a plan review:", options: ["The day before", "4–6 weeks before plan end", "After it expires", "Only if asked"], correct: 1 },
          { q: "SMART goals are:", options: ["Simple, Managed, Assessed, Recorded, Tracked", "Specific, Measurable, Achievable, Relevant, Time-bound", "Standard, Monitored, Approved, Rated, Tested", "Set, Maintained, Achieved, Reported, Timed"], correct: 1 },
          { q: "A PRR is triggered by:", options: ["The SC", "Change of circumstances/participant request", "Annual calendar", "Provider request"], correct: 1 },
          { q: "Supporting evidence can include:", options: ["Only SC notes", "Therapist reports, GP letters, functional assessments", "Social media posts", "Family opinions only"], correct: 1 },
          { q: "If funding is insufficient, you should:", options: ["Accept it", "Document unmet needs with evidence", "Stop services", "Complain informally"], correct: 1 },
        ],
      },
      {
        id: "a2",
        title: "Billing & Price Guide",
        xp: 15,
        cheatSheet: {
          title: "Billing Like a Pro",
          bullets: [
            "Always bill to the correct line item — SC Level 2: 07_002_0106_6_3; Level 3: 07_004_0106_6_3",
            "Check the current Price Guide for max rates (updated 1 July each year)",
            "Bill in minimum time increments per Price Guide rules",
            "Claimable activities: direct client work, provider liaison, report writing, plan review prep, travel (with limits)",
            "Non-claimable: general admin not linked to a participant, internal meetings, marketing",
            "Travel: can claim travel time between participants; not to/from your office",
            "Keep detailed time logs — you may be audited by the NDIA or NDIS Commission",
          ],
        },
        questions: [
          { q: "The NDIS Price Guide is updated:", options: ["Monthly", "1 July each year", "Every 2 years", "Never"], correct: 1 },
          { q: "Which is NOT claimable?", options: ["Report writing", "Provider liaison", "Internal team meetings", "Plan review prep"], correct: 2 },
          { q: "Travel can be claimed:", options: ["To/from your office", "Between participants", "For personal errands", "Never"], correct: 1 },
          { q: "SC Level 2 line item code starts with:", options: ["07_001", "07_002", "07_004", "01_002"], correct: 1 },
          { q: "Why keep detailed time logs?", options: ["For marketing", "You may be audited", "It's optional", "To impress clients"], correct: 1 },
        ],
      },
    ],
  },
];

// Flatten lessons for easy access
const ALL_LESSONS = MODULES.flatMap((m) => m.lessons.map((l) => ({ ...l, moduleColor: m.color, moduleTitle: m.title })));

// ─── Streak & XP helpers ────────────────────────────────────────────────────
const getStoredData = () => {
  try {
    const raw = localStorage.getItem("ndis_sc_data");
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
};
const defaultData = () => ({ xp: 0, streak: 0, lastDate: null, completed: {}, quizScores: {}, hearts: 5, heartsResetTime: null });

// ─── Main App ───────────────────────────────────────────────────────────────
export default function App() {
  const [data, setData] = useState(() => getStoredData() || defaultData());
  const [screen, setScreen] = useState("home"); // home | lesson | quiz | cheatsheet | review | profile
  const [activeLesson, setActiveLesson] = useState(null);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCheat, setActiveCheat] = useState(null);
  const [shakeWrong, setShakeWrong] = useState(false);
  const confettiRef = useRef(null);

  // Persist
  useEffect(() => { try { localStorage.setItem("ndis_sc_data", JSON.stringify(data)); } catch {} }, [data]);

  // Streak logic
  useEffect(() => {
    const today = new Date().toDateString();
    if (data.lastDate && data.lastDate !== today) {
      const last = new Date(data.lastDate);
      const diff = Math.floor((new Date(today) - last) / 86400000);
      if (diff > 1) setData((d) => ({ ...d, streak: 0 }));
    }
  }, []);

  // Hearts regen (1 heart per 30 min)
  useEffect(() => {
    if (data.hearts < 5) {
      const interval = setInterval(() => {
        setData((d) => {
          if (d.hearts >= 5) return d;
          return { ...d, hearts: Math.min(5, d.hearts + 1) };
        });
      }, 1800000);
      return () => clearInterval(interval);
    }
  }, [data.hearts]);

  const markToday = useCallback(() => {
    const today = new Date().toDateString();
    setData((d) => {
      const isNew = d.lastDate !== today;
      return { ...d, lastDate: today, streak: isNew ? d.streak + 1 : d.streak };
    });
  }, []);

  const completeLesson = useCallback((lessonId, score) => {
    markToday();
    const lesson = ALL_LESSONS.find((l) => l.id === lessonId);
    setData((d) => ({
      ...d,
      xp: d.xp + (d.completed[lessonId] ? Math.floor(lesson.xp / 2) : lesson.xp),
      completed: { ...d.completed, [lessonId]: true },
      quizScores: { ...d.quizScores, [lessonId]: Math.max(score, d.quizScores[lessonId] || 0) },
    }));
  }, [markToday]);

  const startLesson = (lesson) => {
    setActiveLesson(lesson);
    setScreen("cheatsheet");
    setActiveCheat(lesson);
  };

  const startQuiz = () => {
    setScreen("quiz");
    setQIndex(0);
    setSelected(null);
    setShowResult(false);
    setQuizCorrect(0);
    setQuizTotal(activeLesson.questions.length);
  };

  const handleAnswer = (idx) => {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);
    const isCorrect = idx === activeLesson.questions[qIndex].correct;
    if (isCorrect) {
      setQuizCorrect((c) => c + 1);
    } else {
      setShakeWrong(true);
      setTimeout(() => setShakeWrong(false), 500);
      setData((d) => ({ ...d, hearts: Math.max(0, d.hearts - 1) }));
    }
  };

  const nextQuestion = () => {
    if (qIndex + 1 >= activeLesson.questions.length) {
      const score = Math.round(((quizCorrect + (selected === activeLesson.questions[qIndex].correct ? 0 : 0)) / quizTotal) * 100);
      completeLesson(activeLesson.id, quizCorrect === quizTotal ? 100 : score);
      setScreen("review");
    } else {
      setQIndex((i) => i + 1);
      setSelected(null);
      setShowResult(false);
    }
  };

  const totalLessons = ALL_LESSONS.length;
  const completedCount = Object.keys(data.completed).length;
  const level = Math.floor(data.xp / 50) + 1;

  // ─── Filtered cheat sheets for search ──────────────────────────────────────
  const filteredLessons = searchTerm.trim()
    ? ALL_LESSONS.filter(
        (l) =>
          l.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          l.cheatSheet.bullets.some((b) => b.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    : [];

  // ─── Render ────────────────────────────────────────────────────────────────
  return (
    <div style={styles.container}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&family=Nunito:wght@400;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes popIn { 0% { transform: scale(0.8); opacity: 0; } 50% { transform: scale(1.05); } 100% { transform: scale(1); opacity: 1; } }
        @keyframes shake { 0%, 100% { transform: translateX(0); } 20%, 60% { transform: translateX(-8px); } 40%, 80% { transform: translateX(8px); } }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.08); } }
        @keyframes confetti { 0% { transform: translateY(0) rotate(0deg); opacity: 1; } 100% { transform: translateY(-200px) rotate(720deg); opacity: 0; } }
        @keyframes slideRight { from { transform: translateX(-100%); opacity:0; } to { transform: translateX(0); opacity:1; } }
        @keyframes glow { 0%, 100% { box-shadow: 0 0 8px rgba(88,204,2,0.3); } 50% { box-shadow: 0 0 20px rgba(88,204,2,0.6); } }
        .shake-anim { animation: shake 0.5s ease; }
        .fade-in { animation: fadeInUp 0.4s ease both; }
        .pop-in { animation: popIn 0.3s ease both; }
        .pulse { animation: pulse 0.6s ease; }
        .slide-r { animation: slideRight 0.35s ease both; }
      `}</style>

      {screen === "home" && (
        <div className="fade-in" style={{ paddingBottom: 90 }}>
          {/* Header */}
          <div style={styles.header}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 28 }}>🦘</span>
              <div>
                <div style={styles.headerTitle}>NDIS SC Pro</div>
                <div style={styles.headerSub}>Support Coordination Mastery</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <div style={styles.statBadge}>
                <span style={{ fontSize: 16 }}>🔥</span>
                <span style={styles.statNum}>{data.streak}</span>
              </div>
              <div style={styles.statBadge}>
                <span style={{ fontSize: 16 }}>💎</span>
                <span style={styles.statNum}>{data.xp}</span>
              </div>
              <div style={styles.statBadge}>
                <span style={{ fontSize: 16 }}>❤️</span>
                <span style={styles.statNum}>{data.hearts}</span>
              </div>
            </div>
          </div>

          {/* Level Bar */}
          <div style={styles.levelBar}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={styles.levelText}>Level {level} — {level < 3 ? "Rookie SC" : level < 6 ? "Confident SC" : level < 10 ? "Senior SC" : "SC Legend"}</span>
              <span style={styles.levelXP}>{data.xp % 50}/50 XP</span>
            </div>
            <div style={styles.progressOuter}>
              <div style={{ ...styles.progressInner, width: `${((data.xp % 50) / 50) * 100}%` }} />
            </div>
            <div style={styles.lessonCount}>{completedCount}/{totalLessons} lessons completed</div>
          </div>

          {/* Search */}
          <div style={styles.searchWrap}>
            <span style={styles.searchIcon}>🔍</span>
            <input
              style={styles.searchInput}
              placeholder="Search cheat sheets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button style={styles.clearBtn} onClick={() => setSearchTerm("")}>✕</button>
            )}
          </div>

          {searchTerm.trim() ? (
            <div style={{ padding: "0 16px" }}>
              {filteredLessons.length === 0 ? (
                <div style={styles.noResults}>No results for "{searchTerm}"</div>
              ) : (
                filteredLessons.map((l, i) => (
                  <div key={l.id} className="slide-r" style={{ ...styles.searchResult, animationDelay: `${i * 0.06}s` }} onClick={() => { setActiveCheat(l); setActiveLesson(l); setScreen("cheatsheet"); }}>
                    <div style={{ ...styles.searchDot, background: l.moduleColor }} />
                    <div>
                      <div style={styles.searchResultTitle}>{l.title}</div>
                      <div style={styles.searchResultSub}>{l.moduleTitle}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            /* Module Path */
            <div style={styles.pathWrap}>
              {MODULES.map((mod, mi) => (
                <div key={mod.id} className="fade-in" style={{ animationDelay: `${mi * 0.08}s`, marginBottom: 28 }}>
                  {/* Module Header */}
                  <div style={{ ...styles.moduleHeader, background: `linear-gradient(135deg, ${mod.color}18, ${mod.color}08)`, borderLeft: `4px solid ${mod.color}` }}>
                    <span style={{ fontSize: 26 }}>{mod.icon}</span>
                    <div>
                      <div style={styles.moduleTitle}>{mod.title}</div>
                      <div style={styles.moduleSub}>{mod.lessons.filter((l) => data.completed[l.id]).length}/{mod.lessons.length} complete</div>
                    </div>
                  </div>
                  {/* Lessons */}
                  <div style={styles.lessonList}>
                    {mod.lessons.map((lesson, li) => {
                      const done = data.completed[lesson.id];
                      const score = data.quizScores[lesson.id];
                      const prevDone = li === 0 || data.completed[mod.lessons[li - 1].id];
                      const locked = !prevDone && li > 0;
                      return (
                        <div
                          key={lesson.id}
                          className={done ? "pulse" : "pop-in"}
                          style={{
                            ...styles.lessonNode,
                            animationDelay: `${li * 0.1}s`,
                            borderColor: done ? mod.color : locked ? "#3a3a4a" : `${mod.color}88`,
                            background: done ? `${mod.color}15` : locked ? "#1e1e2a" : "#252536",
                            opacity: locked ? 0.5 : 1,
                            cursor: locked ? "not-allowed" : "pointer",
                            ...(done ? { animation: "glow 3s ease infinite" } : {}),
                          }}
                          onClick={() => !locked && startLesson({ ...lesson, moduleColor: mod.color })}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1 }}>
                            <div style={{
                              ...styles.lessonCircle,
                              background: done ? mod.color : locked ? "#3a3a4a" : `${mod.color}44`,
                              color: done ? "#fff" : locked ? "#666" : mod.color,
                            }}>
                              {done ? "✓" : locked ? "🔒" : li + 1}
                            </div>
                            <div>
                              <div style={{ ...styles.lessonTitle, color: locked ? "#666" : "#e8e8e8" }}>{lesson.title}</div>
                              <div style={styles.lessonMeta}>
                                {done ? `${score ?? "—"}% · ` : ""}{lesson.xp} XP · {lesson.questions.length} Q's
                              </div>
                            </div>
                          </div>
                          {done && <span style={{ fontSize: 20, color: mod.color }}>⭐</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ─── CHEAT SHEET SCREEN ───────────────────────────────────────────── */}
      {screen === "cheatsheet" && activeCheat && (
        <div className="fade-in" style={{ padding: 16, paddingBottom: 100 }}>
          <button style={styles.backBtn} onClick={() => { setScreen("home"); setActiveCheat(null); }}>
            ← Back
          </button>
          <div style={{ ...styles.cheatCard, borderTop: `4px solid ${activeLesson?.moduleColor || "#58CC02"}` }}>
            <div style={styles.cheatBadge}>📖 CHEAT SHEET</div>
            <h2 style={styles.cheatTitle}>{activeCheat.cheatSheet.title}</h2>
            <div style={{ marginTop: 16 }}>
              {activeCheat.cheatSheet.bullets.map((b, i) => (
                <div key={i} className="slide-r" style={{ ...styles.cheatBullet, animationDelay: `${i * 0.06}s` }}>
                  <div style={{ ...styles.cheatNum, background: `${activeLesson?.moduleColor || "#58CC02"}22`, color: activeLesson?.moduleColor || "#58CC02" }}>{i + 1}</div>
                  <div style={styles.cheatText}>{b}</div>
                </div>
              ))}
            </div>
          </div>
          <button style={{ ...styles.primaryBtn, background: activeLesson?.moduleColor || "#58CC02" }} onClick={startQuiz}>
            🧠 Test Your Knowledge →
          </button>
        </div>
      )}

      {/* ─── QUIZ SCREEN ──────────────────────────────────────────────────── */}
      {screen === "quiz" && activeLesson && (
        <div className="fade-in" style={{ padding: 16, paddingBottom: 100 }}>
          {/* Progress bar */}
          <div style={styles.quizHeader}>
            <button style={styles.closeBtn} onClick={() => setScreen("home")}>✕</button>
            <div style={styles.quizProgressOuter}>
              <div style={{ ...styles.quizProgressInner, width: `${((qIndex + (showResult ? 1 : 0)) / activeLesson.questions.length) * 100}%`, background: activeLesson.moduleColor }} />
            </div>
            <div style={styles.heartDisplay}>❤️ {data.hearts}</div>
          </div>

          <div style={styles.questionCount}>Question {qIndex + 1} of {activeLesson.questions.length}</div>

          <div className={shakeWrong ? "shake-anim" : ""} style={styles.questionCard}>
            <div style={styles.questionText}>{activeLesson.questions[qIndex].q}</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 20 }}>
            {activeLesson.questions[qIndex].options.map((opt, oi) => {
              const isCorrect = oi === activeLesson.questions[qIndex].correct;
              const isSelected = selected === oi;
              let bg = "#252536";
              let border = "#3a3a4a";
              let color = "#e8e8e8";
              if (showResult) {
                if (isCorrect) { bg = "#58CC0222"; border = "#58CC02"; color = "#58CC02"; }
                else if (isSelected && !isCorrect) { bg = "#FF4B4B22"; border = "#FF4B4B"; color = "#FF4B4B"; }
              } else if (isSelected) { bg = `${activeLesson.moduleColor}22`; border = activeLesson.moduleColor; }
              return (
                <button
                  key={oi}
                  className="pop-in"
                  style={{ ...styles.optionBtn, background: bg, borderColor: border, color, animationDelay: `${oi * 0.05}s` }}
                  onClick={() => handleAnswer(oi)}
                >
                  <span style={{ ...styles.optionLetter, borderColor: border, color }}>{String.fromCharCode(65 + oi)}</span>
                  {opt}
                  {showResult && isCorrect && <span style={{ marginLeft: "auto", fontSize: 18 }}>✅</span>}
                  {showResult && isSelected && !isCorrect && <span style={{ marginLeft: "auto", fontSize: 18 }}>❌</span>}
                </button>
              );
            })}
          </div>

          {showResult && (
            <div className="pop-in" style={{ marginTop: 16 }}>
              <div style={{ ...styles.resultBanner, background: selected === activeLesson.questions[qIndex].correct ? "#58CC0222" : "#FF4B4B22", borderColor: selected === activeLesson.questions[qIndex].correct ? "#58CC02" : "#FF4B4B" }}>
                {selected === activeLesson.questions[qIndex].correct ? "🎉 Correct!" : `❌ The answer was: ${activeLesson.questions[qIndex].options[activeLesson.questions[qIndex].correct]}`}
              </div>
              <button style={{ ...styles.primaryBtn, background: activeLesson.moduleColor, marginTop: 12 }} onClick={nextQuestion}>
                {qIndex + 1 >= activeLesson.questions.length ? "See Results →" : "Continue →"}
              </button>
            </div>
          )}
        </div>
      )}

      {/* ─── REVIEW SCREEN ────────────────────────────────────────────────── */}
      {screen === "review" && (
        <div className="fade-in" style={{ padding: 16, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "80vh" }}>
          <div ref={confettiRef} style={styles.confettiWrap}>
            {quizCorrect === quizTotal && ["🎉","⭐","🌟","✨","🏆","💎"].map((e, i) => (
              <span key={i} style={{ ...styles.confettiPiece, left: `${10 + i * 15}%`, animationDelay: `${i * 0.15}s`, animationDuration: `${1 + Math.random()}s` }}>{e}</span>
            ))}
          </div>
          <div className="pop-in" style={styles.reviewCard}>
            <div style={{ fontSize: 64, marginBottom: 12 }}>{quizCorrect === quizTotal ? "🏆" : quizCorrect >= quizTotal * 0.6 ? "👏" : "💪"}</div>
            <h2 style={styles.reviewTitle}>
              {quizCorrect === quizTotal ? "Perfect Score!" : quizCorrect >= quizTotal * 0.6 ? "Great Job!" : "Keep Practicing!"}
            </h2>
            <div style={styles.reviewScore}>{quizCorrect}/{quizTotal} correct</div>
            <div style={styles.reviewXP}>+{activeLesson.xp} XP earned</div>

            <div style={{ display: "flex", gap: 10, marginTop: 24, width: "100%" }}>
              <button style={{ ...styles.secondaryBtn, flex: 1 }} onClick={() => { setScreen("cheatsheet"); setActiveCheat(activeLesson); }}>
                📖 Review
              </button>
              <button style={{ ...styles.primaryBtn, flex: 1, background: activeLesson.moduleColor }} onClick={() => setScreen("home")}>
                Continue →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── Bottom Nav ───────────────────────────────────────────────────── */}
      <div style={styles.bottomNav}>
        <button style={{ ...styles.navBtn, color: screen === "home" ? "#58CC02" : "#777" }} onClick={() => setScreen("home")}>
          <span style={{ fontSize: 22 }}>🏠</span>
          <span style={styles.navLabel}>Learn</span>
        </button>
        <button style={{ ...styles.navBtn, color: "#777" }} onClick={() => { setSearchTerm(""); setScreen("home"); setTimeout(() => document.querySelector("input")?.focus(), 100); }}>
          <span style={{ fontSize: 22 }}>🔍</span>
          <span style={styles.navLabel}>Search</span>
        </button>
        <button style={{ ...styles.navBtn, color: "#777" }} onClick={() => setScreen("home")}>
          <span style={{ fontSize: 22 }}>👤</span>
          <span style={styles.navLabel}>Profile</span>
          <span style={styles.levelBadge}>Lv{level}</span>
        </button>
      </div>
    </div>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────
const styles = {
  container: { fontFamily: "'Nunito', 'DM Sans', sans-serif", background: "#131320", color: "#e8e8e8", minHeight: "100vh", maxWidth: 480, margin: "0 auto", position: "relative", overflow: "hidden" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 16px 8px", background: "linear-gradient(180deg, #1a1a2e 0%, #131320 100%)", position: "sticky", top: 0, zIndex: 10 },
  headerTitle: { fontSize: 20, fontWeight: 800, color: "#58CC02", letterSpacing: "-0.5px" },
  headerSub: { fontSize: 11, color: "#888", fontWeight: 600, letterSpacing: "0.5px", textTransform: "uppercase" },
  statBadge: { display: "flex", alignItems: "center", gap: 4, background: "#1e1e2e", borderRadius: 20, padding: "4px 10px" },
  statNum: { fontSize: 14, fontWeight: 800, color: "#e8e8e8" },
  levelBar: { padding: "12px 16px 8px" },
  levelText: { fontSize: 13, fontWeight: 700, color: "#aaa" },
  levelXP: { fontSize: 12, fontWeight: 700, color: "#58CC02" },
  progressOuter: { height: 10, background: "#2a2a3a", borderRadius: 10, overflow: "hidden" },
  progressInner: { height: "100%", background: "linear-gradient(90deg, #58CC02, #7CE830)", borderRadius: 10, transition: "width 0.5s ease" },
  lessonCount: { fontSize: 11, color: "#666", marginTop: 6, fontWeight: 600 },
  searchWrap: { margin: "12px 16px", position: "relative" },
  searchIcon: { position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 16, pointerEvents: "none" },
  searchInput: { width: "100%", padding: "12px 40px 12px 42px", borderRadius: 14, border: "2px solid #2a2a3a", background: "#1a1a2e", color: "#e8e8e8", fontSize: 15, fontFamily: "'Nunito', sans-serif", fontWeight: 600, outline: "none" },
  clearBtn: { position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#888", fontSize: 16, cursor: "pointer" },
  noResults: { textAlign: "center", color: "#666", padding: 40, fontSize: 15, fontWeight: 600 },
  searchResult: { display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", background: "#1a1a2e", borderRadius: 14, marginBottom: 8, cursor: "pointer", border: "1px solid #2a2a3a" },
  searchDot: { width: 10, height: 10, borderRadius: 10, flexShrink: 0 },
  searchResultTitle: { fontSize: 15, fontWeight: 700, color: "#e8e8e8" },
  searchResultSub: { fontSize: 12, color: "#888", fontWeight: 600 },
  pathWrap: { padding: "8px 16px" },
  moduleHeader: { display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 16, marginBottom: 12 },
  moduleTitle: { fontSize: 17, fontWeight: 800, color: "#e8e8e8" },
  moduleSub: { fontSize: 12, color: "#888", fontWeight: 600 },
  lessonList: { display: "flex", flexDirection: "column", gap: 8, paddingLeft: 12 },
  lessonNode: { display: "flex", alignItems: "center", padding: "14px 16px", borderRadius: 16, border: "2px solid", transition: "all 0.2s ease" },
  lessonCircle: { width: 36, height: 36, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15, flexShrink: 0 },
  lessonTitle: { fontSize: 15, fontWeight: 700 },
  lessonMeta: { fontSize: 12, color: "#888", fontWeight: 600, marginTop: 2 },
  backBtn: { background: "none", border: "none", color: "#888", fontSize: 15, fontWeight: 700, cursor: "pointer", padding: "8px 0", fontFamily: "'Nunito', sans-serif" },
  cheatCard: { background: "#1a1a2e", borderRadius: 20, padding: 20, marginTop: 12, border: "1px solid #2a2a3a" },
  cheatBadge: { fontSize: 11, fontWeight: 800, color: "#58CC02", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 8 },
  cheatTitle: { fontSize: 22, fontWeight: 800, color: "#fff", lineHeight: 1.3 },
  cheatBullet: { display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid #2a2a3a" },
  cheatNum: { width: 28, height: 28, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13, flexShrink: 0, marginTop: 2 },
  cheatText: { fontSize: 14, lineHeight: 1.6, color: "#ccc", fontWeight: 600 },
  primaryBtn: { width: "100%", padding: "16px 24px", borderRadius: 14, border: "none", color: "#fff", fontSize: 16, fontWeight: 800, cursor: "pointer", fontFamily: "'Nunito', sans-serif", marginTop: 16, boxShadow: "0 4px 12px rgba(0,0,0,0.3)" },
  secondaryBtn: { padding: "16px 24px", borderRadius: 14, border: "2px solid #3a3a4a", background: "#1a1a2e", color: "#e8e8e8", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "'Nunito', sans-serif" },
  quizHeader: { display: "flex", alignItems: "center", gap: 12, marginBottom: 20 },
  closeBtn: { background: "none", border: "none", color: "#888", fontSize: 20, cursor: "pointer", padding: 4 },
  quizProgressOuter: { flex: 1, height: 12, background: "#2a2a3a", borderRadius: 10, overflow: "hidden" },
  quizProgressInner: { height: "100%", borderRadius: 10, transition: "width 0.4s ease" },
  heartDisplay: { fontSize: 14, fontWeight: 800, color: "#FF4B4B", whiteSpace: "nowrap" },
  questionCount: { fontSize: 13, color: "#888", fontWeight: 700, marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 },
  questionCard: { background: "#1a1a2e", borderRadius: 20, padding: 24, border: "1px solid #2a2a3a" },
  questionText: { fontSize: 18, fontWeight: 700, lineHeight: 1.5, color: "#fff" },
  optionBtn: { display: "flex", alignItems: "center", gap: 14, padding: "16px 18px", borderRadius: 14, border: "2px solid", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "'Nunito', sans-serif", textAlign: "left", width: "100%", transition: "all 0.15s ease" },
  optionLetter: { width: 32, height: 32, borderRadius: 8, border: "2px solid", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, flexShrink: 0 },
  resultBanner: { padding: "14px 18px", borderRadius: 14, border: "2px solid", fontWeight: 700, fontSize: 14, lineHeight: 1.5 },
  reviewCard: { background: "#1a1a2e", borderRadius: 24, padding: 32, textAlign: "center", width: "100%", border: "1px solid #2a2a3a" },
  reviewTitle: { fontSize: 26, fontWeight: 800, color: "#fff" },
  reviewScore: { fontSize: 18, fontWeight: 700, color: "#aaa", marginTop: 8 },
  reviewXP: { fontSize: 16, fontWeight: 800, color: "#58CC02", marginTop: 8, background: "#58CC0218", display: "inline-block", padding: "6px 16px", borderRadius: 20 },
  confettiWrap: { position: "relative", width: "100%", height: 0 },
  confettiPiece: { position: "absolute", fontSize: 28, animation: "confetti 2s ease forwards" },
  bottomNav: { position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, display: "flex", justifyContent: "space-around", padding: "10px 0 20px", background: "linear-gradient(180deg, transparent 0%, #131320 20%)", backdropFilter: "blur(10px)", borderTop: "1px solid #2a2a3a", zIndex: 20 },
  navBtn: { display: "flex", flexDirection: "column", alignItems: "center", gap: 2, background: "none", border: "none", cursor: "pointer", fontFamily: "'Nunito', sans-serif", position: "relative" },
  navLabel: { fontSize: 11, fontWeight: 700 },
  levelBadge: { position: "absolute", top: -4, right: -8, background: "#58CC02", color: "#000", fontSize: 9, fontWeight: 800, padding: "1px 5px", borderRadius: 8 },
};
