import React, { useState, useEffect, useMemo } from 'react';
import { initializeApp } from 'firebase/app';
import { getFirestore, doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import {
  Shield, Lock, User, LogOut, ChevronRight, Home, CheckCircle2,
  Circle, PlayCircle, FileText, Video, Presentation, Image as ImageIcon,
  Edit3, Save, Plus, Trash2, Sparkles, Search, Users, BarChart3,
  BookOpen, ArrowLeft, ArrowRight, RotateCcw, AlertCircle, Check, X,
  Upload, Eye, EyeOff, Award, HelpCircle, Cloud, CloudOff
} from 'lucide-react';

// Firebase-konfigurasjon for Elektronisk kom - Sauda
const firebaseConfig = {
  apiKey: "AIzaSyCl6equkoCnL0OLL3Sc_kJvNXxiUD4W14s",
  authDomain: "elektronisk-kom--sauda.firebaseapp.com",
  projectId: "elektronisk-kom--sauda",
  storageBucket: "elektronisk-kom--sauda.firebasestorage.app",
  messagingSenderId: "684266535764",
  appId: "1:684266535764:web:b18b5db295f032868ce6c1"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const DATA_DOC_REF = doc(db, 'VG1_platform', 'main_state_v1');

const ADMIN_CODE = '009026';

// Standard underemner for Innbruddsalarmanlegg
const DEFAULT_SUBTOPICS_ALARM = [
  {
    id: 'sub-1',
    number: 1,
    title: 'Generell info',
    learningGoals: [
      'Forklare hensikten med et innbruddsalarmanlegg og hvordan det forebygger innbrudd og skadeverk.',
      'Kjenne til oppbygningen av et komplett anlegg (sentralapparat, betjeningspanel, detektorer, varslingsutstyr og overføring).',
      'Skille mellom skallsikring og romsikring.'
    ],
    content: `Et innbruddsalarmanlegg har som hovedoppgave å oppdage uautorisert inntrenging eller forsøk på inntrenging i et sikret område på et tidligst mulig tidspunkt, og varsle om dette lokalt og/eller til en alarmstasjon.

Hovedkomponenter i et innbruddsalarmanlegg:
1. Sentralapparat (CIE): Hjernen i anlegget som overvåker alle sløyfer/soner, strømforsyning og sabotasjekretser.
2. Betjeningspanel: Brukes til til- og frakobling av anlegget samt avlesning av hendelser og feilmeldinger.
3. Detektorer: Sensorer som registrerer bevegelse, åpning av dører/vinduer, glassbrudd eller vibrasjon.
4. Varslingsutstyr: Innvendige og utvendige sirener og blitzlys som skaper oppmerksomhet og stresser inntrengeren.
5. Alarmoverføring: Sender alarmsignaler til vekterselskap/alarmstasjon via IP (internett) og/eller mobilnett (4G/5G) med toveis overvåking.

Sikringsprinsipper:
- Skallsikring: Sikrer yttervegger, dører og vinduer (f.eks. med magnetkontakter og glassbruddetektorer). Gir tidlig varsling før tyven kommer inn i lokalet, og gjør det mulig å ha alarmen på mens folk oppholder seg inne.
- Romsikring: Overvåker selve rommene innvendig (f.eks. med PIR-bevegelsesdetektorer eller kombidetektorer) dersom noen likevel kommer seg gjennom skallet.`,
    imageUrl: '',
    videoUrl: '',
    pptUrl: '',
    pptName: '',
    questions: [
      {
        id: 'q-1',
        question: 'Hva er hovedforskjellen mellom skallsikring og romsikring?',
        imageUrl: '',
        options: [
          'Skallsikring sikrer dører, vinduer og yttervegger, mens romsikring overvåker bevegelse inne i selve rommene.',
          'Skallsikring brukes kun utendørs, mens romsikring kun brukes i boliger.',
          'Skallsikring bruker bare kameraer, mens romsikring bruker sirener.',
          'Det er ingen forskjell; begrepene betyr akkurat det samme.'
        ],
        correctIndex: 0
      },
      {
        id: 'q-2',
        question: 'Hvilken komponent regnes som selve «hjernen» i et innbruddsalarmanlegg?',
        imageUrl: '',
        options: [
          'Betjeningspanelet',
          'Magnetkontakten',
          'Sentralapparatet',
          'Den utvendige sirenen'
        ],
        correctIndex: 2
      },
      {
        id: 'q-3',
        question: 'Hvorfor benyttes ofte dobbel kommunikasjonsvei (f.eks. både IP og 4G/5G) for alarmoverføring?',
        imageUrl: '',
        options: [
          'For å spare strøm på batteriet i sentralen',
          'For å sikre at alarmen kommer frem til alarmstasjonen selv om én linje faller ut eller blir sabotert',
          'Fordi betjeningspanelet krever to SIM-kort',
          'For å kunne styre lyset i bygget'
        ],
        correctIndex: 1
      }
    ]
  },
  {
    id: 'sub-2',
    number: 2,
    title: 'Regelverk og standarder',
    learningGoals: [
      'Kjenne til relevante standarder som NEK EN 50131-serien og FG-regler for innbruddsalarmanlegg.',
      'Forstå inndelingen i sikkerhetsgrader (Grade 1–4) og miljøklasser.',
      'Kjenne til krav om dokumentasjon, samsvarserklæring og brukeropplæring ved overlevering.'
    ],
    content: `Prosjektering, installasjon og vedlikehold av innbruddsalarmanlegg i Norge styres av europeiske normer (NEK EN 50131-serien) og forsikringsbransjens regelverk (FG-regler).

Sikkerhetsgrader (Security Grades – NEK EN 50131-1):
- Grade 1 (Lav risiko): Forventet inntrenger har liten kunnskap og bruker enkle verktøy. Brukes sjelden i næring.
- Grade 2 (Lav til middels risiko): Vanlig i boliger og mindre næringsbygg/butikker uten spesielt attraktive verdier.
- Grade 3 (Middels til høy risiko): Standardkrav for de fleste næringsbygg, skoler, kontorer og butikker med større verdier. Krever blant annet sabotasjeovervåking og anti-maskering på bevegelsesdetektorer.
- Grade 4 (Høy risiko): Kritisk infrastruktur, banker, gullsmeder og våpenlagre der inntrengeren har avansert utstyr og kunnskap.

FG-godkjenning og dokumentasjon:
Når et forsikringsselskap krever FG-godkjent innbruddsalarm, må både utstyret være godkjent og installatørfirmaet være FG-sertifisert. Ved ferdigstillelse skal anlegget sluttkontrolleres, og kunden skal motta komplett anleggsdokumentasjon, samsvarserklæring, FDV-dokumentasjon og opplæring i bruk.`,
    imageUrl: '',
    videoUrl: '',
    pptUrl: '',
    pptName: '',
    questions: [
      {
        id: 'q-2-1',
        question: 'Hvilken sikkerhetsgrad (Grade) etter NEK EN 50131 brukes vanligvis i næringsbygg og butikker med middels til høy risiko?',
        imageUrl: '',
        options: [
          'Grade 1',
          'Grade 2',
          'Grade 3',
          'Grade 5'
        ],
        correctIndex: 2
      },
      {
        id: 'q-2-2',
        question: 'Hvilken norsk standardserie ligger til grunn for innbrudds- og overfallsalarmanlegg?',
        imageUrl: '',
        options: [
          'NEK 400',
          'NEK EN 50131',
          'NEK 700',
          'TEK17 kapittel 11'
        ],
        correctIndex: 1
      },
      {
        id: 'q-2-3',
        question: 'Hva kreves når et forsikringsselskap stiller krav om FG-godkjent innbruddsalarmanlegg?',
        imageUrl: '',
        options: [
          'Kun at sentralapparatet er montert i et låst rom',
          'At både komponentene er godkjente og installatørfirmaet er FG-sertifisert, samt at komplett dokumentasjon leveres',
          'At anlegget kun bruker trådløse detektorer',
          'At alarmen kobles direkte til politiets nødnummer 112'
        ],
        correctIndex: 1
      }
    ]
  },
  ...Array.from({ length: 13 }, (_, idx) => {
    const num = idx + 3;
    return {
      id: `sub-${num}`,
      number: num,
      title: `Underemne ${num} (Ikke utfylt ennå)`,
      learningGoals: [
        'Læringsmål legges inn av faglærer i admin-modus.'
      ],
      content: 'Fagstoff for dette underemnet er under utarbeidelse. Logg inn som administrator for å legge inn tekst, bilder, video, PowerPoint og slutt-test.',
      imageUrl: '',
      videoUrl: '',
      pptUrl: '',
      pptName: '',
      questions: []
    };
  })
];

const INITIAL_TOPICS = [
  {
    id: 'topic-1',
    number: 1,
    title: 'Innbruddsalarmanlegg',
    description: 'Oppbygning, regelverk (NEK EN 50131 / FG), detektorer, sløyfeteknikk, kabling, idriftsettelse og feilsøking.',
    active: true,
    subtopics: DEFAULT_SUBTOPICS_ALARM
  },
  {
    id: 'topic-2',
    number: 2,
    title: 'Brannalarmanlegg',
    description: 'Planlegging, deteksjon, sløyfer, prosjektering og regelverk (kommer senere).',
    active: false,
    subtopics: Array.from({ length: 15 }, (_, idx) => ({
      id: `t2-sub-${idx + 1}`,
      number: idx + 1,
      title: `Underemne ${idx + 1}`,
      learningGoals: ['Læringsmål legges inn i admin.'],
      content: 'Innhold kommer senere.',
      imageUrl: '',
      videoUrl: '',
      pptUrl: '',
      pptName: '',
      questions: []
    }))
  },
  {
    id: 'topic-3',
    number: 3,
    title: 'Adgangskontrollsystemer',
    description: 'Kortlesere, elektriske sluttstykker, motorlåser og styring av adgang (kommer senere).',
    active: false,
    subtopics: Array.from({ length: 15 }, (_, idx) => ({
      id: `t3-sub-${idx + 1}`,
      number: idx + 1,
      title: `Underemne ${idx + 1}`,
      learningGoals: ['Læringsmål legges inn i admin.'],
      content: 'Innhold kommer senere.',
      imageUrl: '',
      videoUrl: '',
      pptUrl: '',
      pptName: '',
      questions: []
    }))
  },
  {
    id: 'topic-4',
    number: 4,
    title: 'Kameraovervåking (ITV / CCTV)',
    description: 'IP-kameraer, PoE, bildekvalitet, lagring og personvern (kommer senere).',
    active: false,
    subtopics: Array.from({ length: 15 }, (_, idx) => ({
      id: `t4-sub-${idx + 1}`,
      number: idx + 1,
      title: `Underemne ${idx + 1}`,
      learningGoals: ['Læringsmål legges inn i admin.'],
      content: 'Innhold kommer senere.',
      imageUrl: '',
      videoUrl: '',
      pptUrl: '',
      pptName: '',
      questions: []
    }))
  },
  {
    id: 'topic-5',
    number: 5,
    title: 'Spredenett og fiberoptikk',
    description: 'Strukturert kabling, kobber, fiber, terminering og måling (kommer senere).',
    active: false,
    subtopics: Array.from({ length: 15 }, (_, idx) => ({
      id: `t5-sub-${idx + 1}`,
      number: idx + 1,
      title: `Underemne ${idx + 1}`,
      learningGoals: ['Læringsmål legges inn i admin.'],
      content: 'Innhold kommer senere.',
      imageUrl: '',
      videoUrl: '',
      pptUrl: '',
      pptName: '',
      questions: []
    }))
  }
];

const INITIAL_STUDENTS = [
  { code: 'EKOM01', password: '1234', note: 'Elevplass 1' },
  { code: 'EKOM02', password: '1234', note: 'Elevplass 2' },
  { code: 'EKOM03', password: '1234', note: 'Elevplass 3' }
];

// Enkel regelbasert auto-generator av flervalgsspørsmål fra fagstoff
function generateQuestionsFromContent(title, content, learningGoals, count = 4) {
  const cleanText = (content || '').replace(/\s+/g, ' ').trim();
  const sentences = cleanText
    .split(/(?<=[.!?])\s+/)
    .map(s => s.trim())
    .filter(s => s.length > 35 && s.length < 220);

  const generated = [];
  const usedIndices = new Set();

  const definitions = [];
  const lines = (content || '').split('\n').map(l => l.trim()).filter(Boolean);
  for (const line of lines) {
    const match = line.match(/^(?:[-•\d.]+\s*)?([A-ZÆØÅ][^:]{2,45}):\s*(.{20,180})$/);
    if (match) {
      definitions.push({ term: match[1].trim(), desc: match[2].trim() });
    }
  }

  for (let i = 0; i < definitions.length && generated.length < count; i++) {
    const item = definitions[i];
    const distractors = definitions
      .filter((_, idx) => idx !== i)
      .map(d => d.desc)
      .slice(0, 3);

    while (distractors.length < 3) {
      const fallbackDistractors = [
        'En funksjon som kun brukes ved strømbrudd over 48 timer.',
        'Et krav som bare gjelder utendørs montering i bolig.',
        'En komponent som kobles direkte til 230V uten sikring.'
      ];
      distractors.push(fallbackDistractors[distractors.length % fallbackDistractors.length]);
    }

    const options = [item.desc, ...distractors];
    const correctIndex = i % 4;
    const swapped = [...options];
    [swapped[0], swapped[correctIndex]] = [swapped[correctIndex], swapped[0]];

    generated.push({
      id: `auto-q-${Date.now()}-${generated.length}`,
      question: `Hva beskriver «${item.term}» innen ${title.toLowerCase()}?`,
      imageUrl: '',
      options: swapped,
      correctIndex
    });
  }

  for (let i = 0; i < sentences.length && generated.length < count; i++) {
    if (usedIndices.has(i)) continue;
    usedIndices.add(i);
    const sent = sentences[i];
    const words = sent.split(' ');
    const candidateIdx = words.findIndex((w, idx) => idx > 2 && w.replace(/[^a-zA-ZæøåÆØÅ0-9-]/g, '').length >= 6);
    if (candidateIdx === -1) continue;

    const rawWord = words[candidateIdx];
    const cleanWord = rawWord.replace(/[.,!?;:()"]/g, '');
    const maskedSentence = words
      .map((w, idx) => (idx === candidateIdx ? '________' : w))
      .join(' ');

    const otherWords = cleanText
      .split(/\s+/)
      .map(w => w.replace(/[.,!?;:()"]/g, ''))
      .filter(w => w.length >= 6 && w.toLowerCase() !== cleanWord.toLowerCase());

    const uniqueOthers = Array.from(new Set(otherWords)).slice(0, 3);
    while (uniqueOthers.length < 3) {
      const fillers = ['sabotasjekrets', 'spenningsfall', 'dokumentasjon', 'deteksjon'];
      const f = fillers[uniqueOthers.length % fillers.length];
      if (!uniqueOthers.includes(f)) uniqueOthers.push(f);
    }

    const options = [cleanWord, ...uniqueOthers];
    const correctIndex = generated.length % 4;
    [options[0], options[correctIndex]] = [options[correctIndex], options[0]];

    generated.push({
      id: `auto-q-${Date.now()}-${generated.length}`,
      question: `Hvilket fagbegrep mangler i denne setningen fra fagstoffet?
«${maskedSentence}»`,
      imageUrl: '',
      options,
      correctIndex
    });
  }

  while (generated.length < count) {
    const idx = generated.length + 1;
    const goalHint = (learningGoals && learningGoals[0]) ? learningGoals[0] : `hovedprinsippene i ${title}`;
    generated.push({
      id: `auto-q-${Date.now()}-${idx}`,
      question: `Kontrollspørsmål ${idx} (${title}): Hva er viktigst å ivareta knyttet til ${goalHint.toLowerCase().replace(/\.$/, '')}?`,
      imageUrl: '',
      options: [
        'At utførelsen følger gjeldende normer, produsentens anvisning og dokumenteres ved sluttkontroll.',
        'At anlegget kobles uten sabotasjeovervåking for å forenkle feilsøking.',
        'At brukeren selv endrer installatørkoden før overlevering.',
        'At reservebatteri kun monteres dersom bygget mangler internett.'
      ],
      correctIndex: 0
    });
  }

  return generated.slice(0, count);
}

function getEmbedVideoUrl(url) {
  if (!url) return null;
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/);
  if (ytMatch) {
    return `https://www.youtube.com/embed/${ytMatch[1]}`;
  }
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  }
  return null;
}

export default function App() {
  const [topics, setTopics] = useState(INITIAL_TOPICS);
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [progress, setProgress] = useState({});
  const [isLoadingCloud, setIsLoadingCloud] = useState(true);
  const [cloudStatus, setCloudStatus] = useState('connecting'); // 'connecting' | 'connected' | 'error'
  const [saveToast, setSaveToast] = useState(null);

  // Innloggingsstatus (kun selve innloggingsøkten lagres lokalt i nettleseren)
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('ekom_session_v1');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Innloggingsskjema
  const [loginMode, setLoginMode] = useState('student');
  const [studentCodeInput, setStudentCodeInput] = useState('');
  const [studentPassInput, setStudentPassInput] = useState('');
  const [adminCodeInput, setAdminCodeInput] = useState('');
  const [loginError, setLoginError] = useState('');

  // Navigasjon
  const [view, setView] = useState('home');
  const [selectedTopicId, setSelectedTopicId] = useState('topic-1');
  const [selectedSubtopicId, setSelectedSubtopicId] = useState('sub-1');
  const [searchQuery, setSearchQuery] = useState('');

  // Admin redigeringsmodus
  const [isEditingSubtopic, setIsEditingSubtopic] = useState(false);
  const [editDraft, setEditDraft] = useState(null);
  const [autoGenCount, setAutoGenCount] = useState(5);
  const [editingTopicId, setEditingTopicId] = useState(null);
  const [topicDraft, setTopicDraft] = useState(null);
async function compressClipboardImageToDataUrl(file, maxWidth = 720, quality = 0.55) {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, maxWidth / bitmap.width);
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);

    const ctx = canvas.getContext('2d');
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

    return canvas.toDataURL('image/jpeg', quality);
  }

  async function handleContentPaste(e) {
    const items = e.clipboardData?.items;
    if (!items) return;

    const imageItem = Array.from(items).find((item) => item.type.startsWith('image/'));
    if (!imageItem) return;

    e.preventDefault();
    const file = imageItem.getAsFile();
    if (!file) return;

    const dataUrl = await compressClipboardImageToDataUrl(file);
    const textarea = e.target;
    const start = textarea.selectionStart ?? (editDraft?.content || '').length;
    const end = textarea.selectionEnd ?? (editDraft?.content || '').length;
    const marker = `\n![bilde](${dataUrl})\n`;

    const nextContent =
      (editDraft?.content || '').slice(0, start) +
      marker +
      (editDraft?.content || '').slice(end);

    setEditDraft((prev) => ({ ...prev, content: nextContent }));
  }
  // Elev-test state
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Admin: ny elevkode
  const [newStudentCode, setNewStudentCode] = useState('');
  const [newStudentPass, setNewStudentPass] = useState('');
  const [newStudentNote, setNewStudentNote] = useState('');
  const [adminStudentError, setAdminStudentError] = useState('');

  // Sanntidssynkronisering mot Firebase Firestore
  useEffect(() => {
    let isMounted = true;

    const initAndSubscribe = async () => {
      try {
        const snap = await getDoc(DATA_DOC_REF);
        if (!snap.exists()) {
          // Første gang databasen åpnes: opprett standarddata i skyen
          await setDoc(DATA_DOC_REF, {
            topics: INITIAL_TOPICS,
            students: INITIAL_STUDENTS,
            progress: {},
            updatedAt: new Date().toISOString()
          });
        }
      } catch (err) {
        console.error('Feil ved initiell tilkobling til Firebase:', err);
        if (isMounted) setCloudStatus('error');
      }

      const unsubscribe = onSnapshot(
        DATA_DOC_REF,
        (docSnap) => {
          if (!isMounted) return;
          if (docSnap.exists()) {
            const data = docSnap.data();
            if (Array.isArray(data.topics)) setTopics(data.topics);
            if (Array.isArray(data.students)) setStudents(data.students);
            if (data.progress && typeof data.progress === 'object') setProgress(data.progress);
          }
          setCloudStatus('connected');
          setIsLoadingCloud(false);
        },
        (err) => {
          console.error('Sanntidslytting feilet:', err);
          if (isMounted) {
            setCloudStatus('error');
            setIsLoadingCloud(false);
          }
        }
      );

      return unsubscribe;
    };

    let unsubFn;
    initAndSubscribe().then((fn) => {
      unsubFn = fn;
    });

    return () => {
      isMounted = false;
      if (unsubFn) unsubFn();
    };
  }, []);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('ekom_session_v1', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('ekom_session_v1');
      }
    } catch {}
  }, [currentUser]);

  const showToast = (msg) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(null), 3200);
  };

  // Lagre endringer til Firebase Firestore
  const saveToCloud = async (nextTopics, nextStudents, nextProgress, toastMsg = null) => {
    try {
      await setDoc(
        DATA_DOC_REF,
        {
          topics: nextTopics,
          students: nextStudents,
          progress: nextProgress,
          updatedAt: new Date().toISOString()
        },
        { merge: true }
      );
      setCloudStatus('connected');
      if (toastMsg) showToast(toastMsg);
    } catch (err) {
      console.error('Kunne ikke lagre til skyen:', err);
      setCloudStatus('error');
      showToast('Feil ved lagring til sky-database. Sjekk internettforbindelsen.');
    }
  };

  const selectedTopic = useMemo(
    () => topics.find(t => t.id === selectedTopicId) || topics[0],
    [topics, selectedTopicId]
  );

  const selectedSubtopic = useMemo(
    () => selectedTopic?.subtopics.find(s => s.id === selectedSubtopicId) || selectedTopic?.subtopics[0],
    [selectedTopic, selectedSubtopicId]
  );

  // Innlogging
  const handleStudentLogin = (e) => {
    e.preventDefault();
    const code = studentCodeInput.trim().toUpperCase();
    const pass = studentPassInput.trim();
    const found = students.find(s => s.code.toUpperCase() === code && s.password === pass);
    if (!found) {
      setLoginError('Feil elevkode eller passord. Ta kontakt med faglærer.');
      return;
    }
    setLoginError('');
    setCurrentUser({ role: 'student', code: found.code });
    setView('home');
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminCodeInput.trim() === ADMIN_CODE) {
      setLoginError('');
      setCurrentUser({ role: 'admin', code: 'ADMIN' });
      setView('home');
    } else {
      setLoginError('Ugyldig administrator-kode.');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsEditingSubtopic(false);
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  // Registrer at elev har åpnet/lest et underemne
  const markSubtopicRead = (subtopicId) => {
    if (!currentUser || currentUser.role !== 'student') return;
    const code = currentUser.code;
    const userProg = progress[code] || {};
    const existing = userProg[subtopicId] || {};
    if (!existing.read) {
      const nextProgress = {
        ...progress,
        [code]: {
          ...userProg,
          [subtopicId]: {
            ...existing,
            read: true,
            lastVisited: new Date().toISOString()
          }
        }
      };
      setProgress(nextProgress);
      saveToCloud(topics, students, nextProgress);
    }
  };

  const openTopic = (topicId) => {
    setSelectedTopicId(topicId);
    setIsEditingSubtopic(false);
    setView('topic');
  };

  const openSubtopic = (topicId, subtopicId) => {
    setSelectedTopicId(topicId);
    setSelectedSubtopicId(subtopicId);
    setIsEditingSubtopic(false);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setView('subtopic');
    markSubtopicRead(subtopicId);
  };

  const getSubtopicStatus = (studentCode, subtopicId) => {
    const entry = progress[studentCode]?.[subtopicId];
    if (!entry) return 'not_started';
    if (entry.passed) return 'completed';
    if (entry.read) return 'in_progress';
    return 'not_started';
  };

  // Admin: Start redigering av underemne
  const startEditingSubtopic = () => {
    setEditDraft(JSON.parse(JSON.stringify(selectedSubtopic)));
    setIsEditingSubtopic(true);
  };

  const saveSubtopicChanges = async () => {
    if (!editDraft) return;
    const nextTopics = topics.map(t => {
      if (t.id !== selectedTopic.id) return t;
      return {
        ...t,
        subtopics: t.subtopics.map(s => (s.id === editDraft.id ? editDraft : s))
      };
    });
    setTopics(nextTopics);
    setIsEditingSubtopic(false);
    await saveToCloud(nextTopics, students, progress, 'Endringene er lagret i skyen og oppdatert for alle elever!');
  };

  const handleAutoGenerateQuiz = () => {
    if (!editDraft) return;
    const generated = generateQuestionsFromContent(
      editDraft.title,
      editDraft.content,
      editDraft.learningGoals,
      autoGenCount
    );
    setEditDraft({
      ...editDraft,
      questions: generated
    });
    showToast(`Genererte ${generated.length} forslag til testspørsmål ut fra fagstoffet.`);
  };

  const handleFileUploadToDraft = (e, fieldType) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (fieldType === 'image') {
        setEditDraft(prev => ({ ...prev, imageUrl: reader.result }));
      } else if (fieldType === 'ppt') {
        setEditDraft(prev => ({ ...prev, pptUrl: reader.result, pptName: file.name }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleQuestionImageUpload = (e, qIndex) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setEditDraft(prev => {
        if (!prev) return prev;
        const updated = [...prev.questions];
        updated[qIndex] = { ...updated[qIndex], imageUrl: reader.result };
        return { ...prev, questions: updated };
      });
    };
    reader.readAsDataURL(file);
  };

  // Elev: Lever slutt-test
  const handleSubmitQuiz = () => {
    const questions = selectedSubtopic.questions || [];
    if (questions.length === 0) return;

    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctIndex) correctCount++;
    });

    const percentage = Math.round((correctCount / questions.length) * 100);
    const passed = percentage >= 80;
    setQuizSubmitted(true);

    if (currentUser?.role === 'student') {
      const code = currentUser.code;
      const userProg = progress[code] || {};
      const prevEntry = userProg[selectedSubtopic.id] || {};
      const nextProgress = {
        ...progress,
        [code]: {
          ...userProg,
          [selectedSubtopic.id]: {
            ...prevEntry,
            read: true,
            passed: prevEntry.passed || passed,
            bestScore: Math.max(prevEntry.bestScore || 0, percentage),
            attempts: (prevEntry.attempts || 0) + 1,
            lastAttemptAt: new Date().toISOString()
          }
        }
      };
      setProgress(nextProgress);
      saveToCloud(topics, students, nextProgress);
    }
  };

  const handleRetryQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  // Admin: Elevkode-administrasjon
  const handleAddStudent = async (e) => {
    e.preventDefault();
    const code = newStudentCode.trim().toUpperCase();
    const pass = newStudentPass.trim();
    if (!code || !pass) {
      setAdminStudentError('Fyll inn både elevkode og passord.');
      return;
    }
    if (students.some(s => s.code.toUpperCase() === code)) {
      setAdminStudentError('Denne elevkoden finnes allerede.');
      return;
    }
    const nextStudents = [...students, { code, password: pass, note: newStudentNote.trim() }];
    setStudents(nextStudents);
    setNewStudentCode('');
    setNewStudentPass('');
    setNewStudentNote('');
    setAdminStudentError('');
    await saveToCloud(topics, nextStudents, progress, `Elevkode ${code} ble opprettet og lagret.`);
  };

  const handleDeleteStudent = async (code) => {
    const nextStudents = students.filter(s => s.code !== code);
    setStudents(nextStudents);
    await saveToCloud(topics, nextStudents, progress, `Elevkode ${code} ble slettet.`);
  };

  // Søk på tvers av aktive emner og underemner
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results = [];
    topics.forEach(t => {
      if (!t.active && currentUser?.role !== 'admin') return;
      t.subtopics.forEach(s => {
        const hay = `${s.title} ${s.content} ${(s.learningGoals || []).join(' ')}`.toLowerCase();
        if (hay.includes(q)) {
          results.push({ topic: t, subtopic: s });
        }
      });
    });
    return results;
  }, [searchQuery, topics, currentUser]);

  if (isLoadingCloud) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white p-4">
        <div className="bg-blue-600/20 border border-blue-500/30 p-4 rounded-2xl mb-4 animate-pulse">
          <Shield className="w-10 h-10 text-blue-400" />
        </div>
        <h2 className="text-lg font-bold">Kobler til fagplattformen...</h2>
        <p className="text-sm text-slate-400 mt-1">Henter siste fagstoff og elevdata fra skyen</p>
      </div>
    );
  }

  // ==================== INNLOGGINGSSKJERM ====================
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
          <div className="bg-slate-900 px-6 py-7 text-white text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-600/20 border border-blue-400/30 text-blue-400 mb-3">
              <Shield className="w-8 h-8" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Elektronisk kommunikasjon</h1>
            <p className="text-slate-300 text-sm mt-1">Vg2 Elenergi og ekom – Læringsplattform</p>
          </div>

          <div className="flex border-b border-slate-200 bg-slate-50">
            <button
              type="button"
              onClick={() => { setLoginMode('student'); setLoginError(''); }}
              className={`flex-1 py-3.5 text-sm font-semibold flex items-center justify-center gap-2 transition ${
                loginMode === 'student'
                  ? 'bg-white text-blue-700 border-b-2 border-blue-600'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <User className="w-4 h-4" />
              Elevpålogging
            </button>
            <button
              type="button"
              onClick={() => { setLoginMode('admin'); setLoginError(''); }}
              className={`flex-1 py-3.5 text-sm font-semibold flex items-center justify-center gap-2 transition ${
                loginMode === 'admin'
                  ? 'bg-white text-amber-700 border-b-2 border-amber-600'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Lock className="w-4 h-4" />
              Admin
            </button>
          </div>

          <div className="p-6">
            {loginError && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            {loginMode === 'student' ? (
              <form onSubmit={handleStudentLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Elevkode</label>
                  <input
                    type="text"
                    placeholder="F.eks. EKOM01"
                    value={studentCodeInput}
                    onChange={(e) => setStudentCodeInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none uppercase"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Passord</label>
                  <input
                    type="password"
                    placeholder="••••"
                    value={studentPassInput}
                    onChange={(e) => setStudentPassInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm transition"
                >
                  Logg inn som elev
                </button>
                <p className="text-xs text-slate-400 text-center pt-1">
                  Bruk elevkode og passord utdelt av faglærer.
                </p>
              </form>
            ) : (
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Administrator-kode</label>
                  <input
                    type="password"
                    placeholder="Skriv inn admin-kode"
                    value={adminCodeInput}
                    onChange={(e) => setAdminCodeInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg shadow-sm transition"
                >
                  Logg inn som administrator
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  const isAdmin = currentUser.role === 'admin';

  // ==================== HOVEDAPPLIKASJON ====================
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      {/* Toast-melding */}
      {saveToast && (
        <div className="fixed bottom-5 right-5 z-50 bg-emerald-700 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2.5 text-sm font-medium">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{saveToast}</span>
        </div>
      )}

      {/* Toppbar */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            onClick={() => { setView('home'); setIsEditingSubtopic(false); }}
            className="flex items-center gap-3 text-left hover:opacity-90 transition"
          >
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-sm sm:text-base leading-tight">Elektroniske kretser og nettverk</div>
              <div className="text-xs text-slate-400">Vg1 Elektro og datateknologi</div>
            </div>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Skystatus-indikator */}
            <div
              title={cloudStatus === 'connected' ? 'Tilkoblet sky-database' : 'Problem med skytilkobling'}
              className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                cloudStatus === 'connected'
                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                  : 'bg-red-500/10 text-red-300 border-red-500/30'
              }`}
            >
              {cloudStatus === 'connected' ? <Cloud className="w-3.5 h-3.5" /> : <CloudOff className="w-3.5 h-3.5" />}
              <span>{cloudStatus === 'connected' ? 'Sky lagring aktiv' : 'Frakoblet'}</span>
            </div>

            {isAdmin && (
              <button
                onClick={() => { setView('admin_students'); setIsEditingSubtopic(false); }}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-1.5 transition ${
                  view === 'admin_students'
                    ? 'bg-amber-500 text-slate-950 font-semibold'
                    : 'bg-slate-800 text-amber-300 hover:bg-slate-700 border border-amber-500/30'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Elever & Fremdrift</span>
              </button>
            )}

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-xs font-medium text-slate-200 border border-slate-700">
              {isAdmin ? (
                <>
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Admin-modus</span>
                </>
              ) : (
                <>
                  <User className="w-3.5 h-3.5 text-blue-400" />
                  <span>Elev: {currentUser.code}</span>
                </>
              )}
            </div>

            <button
              onClick={handleLogout}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
              title="Logg ut"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Brødsmulesti */}
      {view !== 'home' && (
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center flex-wrap gap-1.5 text-xs sm:text-sm text-slate-600">
            <button
              onClick={() => { setView('home'); setIsEditingSubtopic(false); }}
              className="flex items-center gap-1 hover:text-blue-600 font-medium"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Hovedemner</span>
            </button>

            {view === 'admin_students' && (
              <>
                <ChevronRight className="w-4 h-4 text-slate-400" />
                <span className="font-semibold text-slate-900">Elevkoder og fremdriftsoversikt</span>
              </>
            )}

            {(view === 'topic' || view === 'subtopic') && selectedTopic && (
              <>
                <ChevronRight className="w-4 h-4 text-slate-400" />
                <button
                  onClick={() => openTopic(selectedTopic.id)}
                  className={`hover:text-blue-600 ${view === 'topic' ? 'font-semibold text-slate-900' : ''}`}
                >
                  {selectedTopic.number}. {selectedTopic.title}
                </button>
              </>
            )}

            {view === 'subtopic' && selectedSubtopic && (
              <>
                <ChevronRight className="w-4 h-4 text-slate-400" />
                <span className="font-semibold text-slate-900">
                  {selectedSubtopic.number}. {selectedSubtopic.title}
                </span>
              </>
            )}
          </div>
        </div>
      )}

      {/* Hovedinnhold */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* ==================== NIVÅ 1: FORSIDE (5 HOVEDEMNER) ==================== */}
        {view === 'home' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Fagoversikt – Elektronisk kretser og nettverk</h1>
                <p className="text-slate-600 text-sm mt-1">
                  Velg et hovedemne nedenfor for å åpne fagstoff, presentasjoner, videoer og slutt-tester.
                </p>
              </div>

              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Søk i fagstoff..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
            </div>

            {searchQuery.trim() !== '' && (
              <div className="bg-white p-5 rounded-2xl border border-blue-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-slate-900 text-sm">
                    Søkeresultater for «{searchQuery}» ({searchResults.length})
                  </h2>
                  <button onClick={() => setSearchQuery('')} className="text-xs text-slate-500 hover:text-slate-800">
                    Tøm søk
                  </button>
                </div>
                {searchResults.length === 0 ? (
                  <p className="text-sm text-slate-500">Ingen treff i fagstoffet.</p>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {searchResults.map(({ topic, subtopic }) => (
                      <button
                        key={subtopic.id}
                        onClick={() => openSubtopic(topic.id, subtopic.id)}
                        className="p-3 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 text-left transition flex items-center justify-between"
                      >
                        <div>
                          <div className="text-xs text-blue-600 font-medium">{topic.title}</div>
                          <div className="font-semibold text-sm text-slate-900">
                            {subtopic.number}. {subtopic.title}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {topics.map((topic) => {
                const isLockedForStudent = !topic.active && !isAdmin;
                const completedCount = !isAdmin
                  ? topic.subtopics.filter(s => getSubtopicStatus(currentUser.code, s.id) === 'completed').length
                  : 0;
                const progressPct = Math.round((completedCount / topic.subtopics.length) * 100);

                return (
                  <div
                    key={topic.id}
                    className={`rounded-2xl border transition flex flex-col justify-between ${
                      topic.active
                        ? 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300'
                        : 'bg-slate-100/80 border-slate-200/80 opacity-80'
                    }`}
                  >
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                          topic.active ? 'bg-blue-100 text-blue-800' : 'bg-slate-200 text-slate-600'
                        }`}>
                          Emne {topic.number}
                        </span>

                        {isAdmin && (
                          <button
                            onClick={() => {
                              setEditingTopicId(topic.id);
                              setTopicDraft({ ...topic });
                            }}
                            className="text-xs px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 hover:bg-amber-200 font-medium flex items-center gap-1"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>Rediger emne</span>
                          </button>
                        )}
                      </div>

                      {editingTopicId === topic.id && topicDraft ? (
                        <div className="space-y-3 bg-amber-50/70 p-3 rounded-xl border border-amber-200">
                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Emnetittel</label>
                            <input
                              type="text"
                              value={topicDraft.title}
                              onChange={(e) => setTopicDraft({ ...topicDraft, title: e.target.value })}
                              className="w-full px-2.5 py-1.5 text-sm rounded border border-slate-300 bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">Kort beskrivelse</label>
                            <textarea
                              rows={2}
                              value={topicDraft.description}
                              onChange={(e) => setTopicDraft({ ...topicDraft, description: e.target.value })}
                              className="w-full px-2.5 py-1.5 text-sm rounded border border-slate-300 bg-white"
                            />
                          </div>
                          <label className="flex items-center gap-2 text-xs font-medium text-slate-800 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={topicDraft.active}
                              onChange={(e) => setTopicDraft({ ...topicDraft, active: e.target.checked })}
                              className="rounded text-blue-600"
                            />
                            <span>Aktivt og synlig for elever</span>
                          </label>
                          <div className="flex gap-2 pt-1">
                            <button
                              onClick={async () => {
                                const nextTopics = topics.map(t => (t.id === topicDraft.id ? topicDraft : t));
                                setTopics(nextTopics);
                                setEditingTopicId(null);
                                await saveToCloud(nextTopics, students, progress, 'Hovedemne oppdatert i skyen.');
                              }}
                              className="flex-1 py-1.5 bg-emerald-600 text-white text-xs font-semibold rounded hover:bg-emerald-700"
                            >
                              Lagre
                            </button>
                            <button
                              onClick={() => setEditingTopicId(null)}
                              className="px-2.5 py-1.5 bg-slate-200 text-slate-700 text-xs font-semibold rounded hover:bg-slate-300"
                            >
                              Avbryt
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <h2 className="text-lg font-bold text-slate-900 mb-2">{topic.title}</h2>
                          <p className="text-sm text-slate-600 leading-relaxed">{topic.description}</p>
                        </>
                      )}
                    </div>

                    <div className="px-6 pb-6 pt-2">
                      {!isAdmin && topic.active && (
                        <div className="mb-4">
                          <div className="flex justify-between text-xs text-slate-500 mb-1">
                            <span>Fremdrift</span>
                            <span className="font-semibold text-slate-700">
                              {completedCount} / {topic.subtopics.length} fullført
                            </span>
                          </div>
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-emerald-500 transition-all duration-300"
                              style={{ width: `${progressPct}%` }}
                            />
                          </div>
                        </div>
                      )}

                      <button
                        disabled={isLockedForStudent}
                        onClick={() => openTopic(topic.id)}
                        className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition ${
                          isLockedForStudent
                            ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                            : 'bg-slate-900 hover:bg-blue-700 text-white'
                        }`}
                      >
                        {isLockedForStudent ? (
                          <span>Kommer senere</span>
                        ) : (
                          <>
                            <span>Åpne emne (15 underemner)</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== NIVÅ 2: EMNESIDE (15 BOKSER) ==================== */}
        {view === 'topic' && selectedTopic && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
                  Hovedemne {selectedTopic.number}
                </div>
                <h1 className="text-2xl font-bold text-slate-900">{selectedTopic.title}</h1>
                <p className="text-slate-600 text-sm mt-1">{selectedTopic.description}</p>
              </div>

              {!isAdmin && (
                <div className="bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 shrink-0 min-w-[210px]">
                  <div className="text-xs text-slate-500 mb-1">Din fremdrift i emnet</div>
                  <div className="text-lg font-bold text-slate-900">
                    {selectedTopic.subtopics.filter(s => getSubtopicStatus(currentUser.code, s.id) === 'completed').length} av 15 fullført
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-1.5">
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Bestått</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Påbegynt</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" /> Ikke startet</span>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {selectedTopic.subtopics.map((sub) => {
                const status = !isAdmin ? getSubtopicStatus(currentUser.code, sub.id) : 'admin';
                const hasQuiz = (sub.questions || []).length > 0;
                const bestScore = !isAdmin ? progress[currentUser.code]?.[sub.id]?.bestScore : null;

                let cardStyle = 'bg-white border-slate-200 hover:border-blue-400 hover:shadow-md';
                if (status === 'completed') {
                  cardStyle = 'bg-emerald-50/40 border-emerald-300 hover:border-emerald-500 shadow-sm';
                } else if (status === 'in_progress') {
                  cardStyle = 'bg-amber-50/40 border-amber-300 hover:border-amber-500 shadow-sm';
                }

                return (
                  <button
                    key={sub.id}
                    onClick={() => openSubtopic(selectedTopic.id, sub.id)}
                    className={`p-5 rounded-2xl border text-left transition flex flex-col justify-between min-h-[135px] ${cardStyle}`}
                  >
                    <div className="flex items-start justify-between gap-2 w-full">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 text-white text-sm font-bold shrink-0">
                        {sub.number}
                      </span>

                      {status === 'completed' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Bestått {bestScore ? `(${bestScore}%)` : ''}
                        </span>
                      )}
                      {status === 'in_progress' && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                          <BookOpen className="w-3.5 h-3.5" />
                          Lest
                        </span>
                      )}
                      {status === 'not_started' && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-500">
                          <Circle className="w-3 h-3" />
                          Ikke lest
                        </span>
                      )}
                      {isAdmin && (
                        <span className="text-xs text-slate-400 font-medium">
                          {hasQuiz ? `${sub.questions.length} spm` : 'Ingen test'}
                        </span>
                      )}
                    </div>

                    <div className="mt-3">
                      <h3 className="font-bold text-slate-900 text-base leading-snug">{sub.title}</h3>
                      <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                        {sub.imageUrl && <span className="flex items-center gap-1"><ImageIcon className="w-3.5 h-3.5 text-blue-600" /> Bilde</span>}
                        {sub.videoUrl && <span className="flex items-center gap-1"><Video className="w-3.5 h-3.5 text-red-600" /> Video</span>}
                        {sub.pptUrl && <span className="flex items-center gap-1"><Presentation className="w-3.5 h-3.5 text-orange-600" /> PPT</span>}
                        {hasQuiz && <span className="flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5 text-emerald-600" /> Slutt-test</span>}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== NIVÅ 3: FAGSIDE (UNDEREMNE + SLUTT-TEST) ==================== */}
        {view === 'subtopic' && selectedTopic && selectedSubtopic && (
          <div className="space-y-6">
            {/* Toppbanner på fagsiden */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
                  <span>{selectedTopic.title}</span>
                  <span>•</span>
                  <span>Underemne {selectedSubtopic.number} av 15</span>
                </div>
                <h1 className="text-2xl font-bold text-slate-900">
                  {selectedSubtopic.number}. {selectedSubtopic.title}
                </h1>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  onClick={() => openTopic(selectedTopic.id)}
                  className="px-3.5 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-medium flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Oversikt</span>
                </button>

                {isAdmin && !isEditingSubtopic && (
                  <button
                    onClick={startEditingSubtopic}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold text-sm flex items-center gap-1.5 shadow-sm"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span>Rediger underemne</span>
                  </button>
                )}
              </div>
            </div>

            {/* ADMIN REDIGERINGSMODUS */}
            {isAdmin && isEditingSubtopic && editDraft ? (
              <div className="bg-white rounded-2xl border-2 border-amber-400 shadow-md p-6 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-700">Administrator-redigering</span>
                    <h2 className="text-lg font-bold text-slate-900">Rediger innhold og slutt-test</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsEditingSubtopic(false)}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold"
                    >
                      Avbryt
                    </button>
                    <button
                      onClick={saveSubtopicChanges}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center gap-1.5 shadow-sm"
                    >
                      <Save className="w-4 h-4" />
                      <span>Lagre endringer</span>
                    </button>
                  </div>
                </div>

                {/* Tittel */}
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-1">Tittel på underemne</label>
                  <input
                    type="text"
                    value={editDraft.title}
                    onChange={(e) => setEditDraft({ ...editDraft, title: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                </div>

                {/* Læringsmål */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-sm font-semibold text-slate-800">Læringsmål</label>
                    <button
                      type="button"
                      onClick={() => setEditDraft({ ...editDraft, learningGoals: [...(editDraft.learningGoals || []), ''] })}
                      className="text-xs text-blue-600 hover:underline font-semibold flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Legg til læringsmål
                    </button>
                  </div>
                  <div className="space-y-2">
                    {(editDraft.learningGoals || []).map((goal, idx) => (
                      <div key={idx} className="flex gap-2">
                        <input
                          type="text"
                          value={goal}
                          onChange={(e) => {
                            const updated = [...editDraft.learningGoals];
                            updated[idx] = e.target.value;
                            setEditDraft({ ...editDraft, learningGoals: updated });
                          }}
                          className="flex-1 px-3 py-1.5 text-sm rounded-lg border border-slate-300"
                          placeholder="Skriv læringsmål..."
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const updated = editDraft.learningGoals.filter((_, i) => i !== idx);
                            setEditDraft({ ...editDraft, learningGoals: updated });
                          }}
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Fagstoff */}
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-1">Fagstoff (tekst)</label>
                  <textarea
                   rows={10}
                    value={editDraft.content}
                    onChange={(e) => setEditDraft({ ...editDraft, content: e.target.value })}
                    onPaste={handleContentPaste}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500 outline-none text-sm leading-relaxed"
                    placeholder="Skriv eller lim inn fagstoff her... (Ctrl+V for skjermbilde)"
                  />
                </div>

                {/* Media: Bilde, Video, PowerPoint */}
                <div className="grid md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  {/* Bilde */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase text-slate-700 flex items-center gap-1.5">
                      <ImageIcon className="w-4 h-4 text-blue-600" /> Bilde / Koblingsskjema
                    </label>
                    <input
                      type="text"
                      placeholder="Lim inn bilde-URL..."
                      value={editDraft.imageUrl || ''}
                      onChange={(e) => setEditDraft({ ...editDraft, imageUrl: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                    <label className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-slate-400 bg-white hover:bg-slate-100 text-xs font-medium cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Last opp bildefil</span>
                      <input type="file" accept="image/*" onChange={(e) => handleFileUploadToDraft(e, 'image')} className="hidden" />
                    </label>
                    {editDraft.imageUrl && (
                      <button
                        type="button"
                        onClick={() => setEditDraft({ ...editDraft, imageUrl: '' })}
                        className="text-xs text-red-600 hover:underline"
                      >
                        Fjern bilde
                      </button>
                    )}
                  </div>

                  {/* Video */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase text-slate-700 flex items-center gap-1.5">
                      <Video className="w-4 h-4 text-red-600" /> Video (YouTube / Vimeo / lenke)
                    </label>
                    <input
                      type="text"
                      placeholder="https://www.youtube.com/watch?v=..."
                      value={editDraft.videoUrl || ''}
                      onChange={(e) => setEditDraft({ ...editDraft, videoUrl: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                    <p className="text-[11px] text-slate-500">YouTube- og Vimeo-lenker bygges automatisk inn som videospiller.</p>
                  </div>

                  {/* PowerPoint */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase text-slate-700 flex items-center gap-1.5">
                      <Presentation className="w-4 h-4 text-orange-600" /> PowerPoint / Presentasjon
                    </label>
                    <input
                      type="text"
                      placeholder="Lim inn lenke (OneDrive/SharePoint/PDF)..."
                      value={editDraft.pptUrl || ''}
                      onChange={(e) => setEditDraft({ ...editDraft, pptUrl: e.target.value, pptName: 'Presentasjon' })}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                    <label className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-dashed border-slate-400 bg-white hover:bg-slate-100 text-xs font-medium cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Last opp PPTX / PDF</span>
                      <input type="file" accept=".ppt,.pptx,.pdf" onChange={(e) => handleFileUploadToDraft(e, 'ppt')} className="hidden" />
                    </label>
                    {editDraft.pptName && editDraft.pptUrl && (
                      <div className="text-[11px] text-emerald-700 font-medium truncate">Valgt: {editDraft.pptName}</div>
                    )}
                  </div>
                </div>

                {/* Slutt-test redigering + Auto-generering */}
                <div className="border-t border-slate-200 pt-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-blue-50 p-4 rounded-xl border border-blue-200">
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-blue-600" />
                        Slutt-test & Auto-generering av spørsmål
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Generer spørsmål automatisk ut fra fagstoffet ovenfor, og rediger dem fritt etterpå.
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={autoGenCount}
                        onChange={(e) => setAutoGenCount(Number(e.target.value))}
                        className="px-2.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white"
                      >
                        {[3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                          <option key={n} value={n}>{n} spørsmål</option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={handleAutoGenerateQuiz}
                        className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Auto-generer fra fagstoff</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {(editDraft.questions || []).map((q, qIdx) => (
                      <div key={q.id || qIdx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-700">Spørsmål {qIdx + 1}</span>
                          <button
                            type="button"
                            onClick={() => {
                              const updated = editDraft.questions.filter((_, i) => i !== qIdx);
                              setEditDraft({ ...editDraft, questions: updated });
                            }}
                            className="text-xs text-red-600 hover:underline flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Slett spørsmål
                          </button>
                        </div>

                        <textarea
                          rows={2}
                          value={q.question}
                          onChange={(e) => {
                            const updated = [...editDraft.questions];
                            updated[qIdx] = { ...q, question: e.target.value };
                            setEditDraft({ ...editDraft, questions: updated });
                          }}
                          placeholder="Skriv spørsmålstekst..."
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
                        />

                        {/* Bilde på enkeltspørsmål */}
                        <div className="bg-white p-3 rounded-lg border border-slate-200 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                              <ImageIcon className="w-3.5 h-3.5 text-blue-600" />
                              Bilde til dette spørsmålet (valgfritt)
                            </span>
                            <div className="flex items-center gap-2">
                              <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-medium cursor-pointer">
                                <Upload className="w-3 h-3" />
                                <span>Last opp bilde</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => handleQuestionImageUpload(e, qIdx)}
                                  className="hidden"
                                />
                              </label>
                              {q.imageUrl && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const updated = [...editDraft.questions];
                                    updated[qIdx] = { ...q, imageUrl: '' };
                                    setEditDraft({ ...editDraft, questions: updated });
                                  }}
                                  className="text-xs text-red-600 hover:underline"
                                >
                                  Fjern bilde
                                </button>
                              )}
                            </div>
                          </div>
                          <input
                            type="text"
                            placeholder="Eller lim inn bilde-URL her..."
                            value={q.imageUrl || ''}
                            onChange={(e) => {
                              const updated = [...editDraft.questions];
                              updated[qIdx] = { ...q, imageUrl: e.target.value };
                              setEditDraft({ ...editDraft, questions: updated });
                            }}
                            className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300"
                          />
                          {q.imageUrl && (
                            <div className="pt-1">
                              <img
                                src={q.imageUrl}
                                alt={`Forhåndsvisning spørsmål ${qIdx + 1}`}
                                className="max-h-36 rounded-md border border-slate-200 object-contain"
                              />
                            </div>
                          )}
                        </div>

                        <div className="grid sm:grid-cols-2 gap-2.5">
                          {q.options.map((opt, oIdx) => (
                            <div
                              key={oIdx}
                              className={`flex items-center gap-2 p-2 rounded-lg border ${
                                q.correctIndex === oIdx ? 'bg-emerald-50 border-emerald-400' : 'bg-white border-slate-200'
                              }`}
                            >
                              <input
                                type="radio"
                                name={`correct-${qIdx}`}
                                checked={q.correctIndex === oIdx}
                                onChange={() => {
                                  const updated = [...editDraft.questions];
                                  updated[qIdx] = { ...q, correctIndex: oIdx };
                                  setEditDraft({ ...editDraft, questions: updated });
                                }}
                                title="Marker som riktig svar"
                              />
                              <input
                                type="text"
                                value={opt}
                                onChange={(e) => {
                                  const newOpts = [...q.options];
                                  newOpts[oIdx] = e.target.value;
                                  const updated = [...editDraft.questions];
                                  updated[qIdx] = { ...q, options: newOpts };
                                  setEditDraft({ ...editDraft, questions: updated });
                                }}
                                placeholder={`Alternativ ${oIdx + 1}`}
                                className="flex-1 text-xs bg-transparent outline-none"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const newQ = {
                        id: `manual-q-${Date.now()}`,
                        question: '',
                        imageUrl: '',
                        options: ['', '', '', ''],
                        correctIndex: 0
                      };
                      setEditDraft({ ...editDraft, questions: [...(editDraft.questions || []), newQ] });
                    }}
                    className="px-4 py-2 rounded-xl border border-dashed border-slate-400 text-slate-700 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Legg til nytt spørsmål manuelt</span>
                  </button>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t border-slate-200">
                  <button
                    onClick={() => setIsEditingSubtopic(false)}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold"
                  >
                    Avbryt
                  </button>
                  <button
                    onClick={saveSubtopicChanges}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center gap-2 shadow-sm"
                  >
                    <Save className="w-4 h-4" />
                    <span>Lagre alle endringer</span>
                  </button>
                </div>
              </div>
            ) : (
              /* VISNINGSMODUS FOR ELEV OG ADMIN */
              <div className="space-y-6">
                {/* 1. Læringsmål */}
                {selectedSubtopic.learningGoals && selectedSubtopic.learningGoals.length > 0 && (
                  <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-5">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-blue-900 mb-2.5 flex items-center gap-2">
                      <Award className="w-4 h-4 text-blue-600" />
                      Læringsmål for dette underemnet
                    </h2>
                    <ul className="space-y-1.5">
                      {selectedSubtopic.learningGoals.map((goal, idx) => (
                        <li key={idx} className="text-sm text-slate-800 flex items-start gap-2">
                          <Check className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* 2. Fagstoff og bilde */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                    <FileText className="w-5 h-5 text-blue-600" />
                    Fagstoff
                  </h2>

                   <div className="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-3">
                    {(selectedSubtopic.content || '').split(/(!\[[^\]]*\]\([^)]+\))/g).map((part, idx) => {
                      const match = part.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
                      if (match) {
                        return (
                          <div key={idx} className="my-2">
                            <img
                              src={match[2]}
                              alt={match[1] || 'Skjermbilde'}
                              className="rounded-xl border border-slate-200 bg-slate-50 p-2 max-h-96 w-auto object-contain"
                            />
                          </div>
                        );
                      }
                      return (
                        <div key={idx} className="whitespace-pre-line">
                          {part}
                        </div>
                      );
                    })}
                  </div>

                  {selectedSubtopic.imageUrl && (
                    <div className="pt-2">
                      <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 p-2 inline-block max-w-full">
                        <img
                          src={selectedSubtopic.imageUrl}
                          alt={selectedSubtopic.title}
                          className="max-h-96 rounded-lg object-contain mx-auto"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. Video og PowerPoint */}
                {(selectedSubtopic.videoUrl || selectedSubtopic.pptUrl) && (
                  <div className="grid md:grid-cols-2 gap-5">
                    {selectedSubtopic.videoUrl && (
                      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
                        <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                          <Video className="w-5 h-5 text-red-600" />
                          Opplæringsvideo
                        </h3>
                        {getEmbedVideoUrl(selectedSubtopic.videoUrl) ? (
                          <div className="aspect-video rounded-xl overflow-hidden bg-slate-900">
                            <iframe
                              src={getEmbedVideoUrl(selectedSubtopic.videoUrl)}
                              title="Undervisningsvideo"
                              className="w-full h-full"
                              allowFullScreen
                            />
                          </div>
                        ) : (
                          <a
                            href={selectedSubtopic.videoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 text-red-700 hover:bg-red-100 font-semibold text-sm"
                          >
                            <PlayCircle className="w-4 h-4" />
                            <span>Åpne videolenke</span>
                          </a>
                        )}
                      </div>
                    )}

                    {selectedSubtopic.pptUrl && (
                      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                            <Presentation className="w-5 h-5 text-orange-600" />
                            Presentasjon (PowerPoint)
                          </h3>
                          <p className="text-sm text-slate-600">
                            Åpne eller last ned lysbildepresentasjonen til dette underemnet for gjennomgang og repetisjon.
                          </p>
                        </div>
                        <a
                          href={selectedSubtopic.pptUrl}
                          download={selectedSubtopic.pptName || 'presentasjon'}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm transition"
                        >
                          <Presentation className="w-4 h-4" />
                          <span>Åpne / last ned {selectedSubtopic.pptName || 'PowerPoint'}</span>
                        </a>
                      </div>
                    )}
                  </div>
                )}

                {/* 4. Slutt-test */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        Slutt-test: {selectedSubtopic.title}
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Du må ha minst 80 % riktig for å få underemnet godkjent (grønt). Du kan ta testen så mange ganger du vil.
                      </p>
                    </div>

                    {!isAdmin && progress[currentUser.code]?.[selectedSubtopic.id]?.passed && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 self-start">
                        <CheckCircle2 className="w-4 h-4" />
                        Bestått (Beste: {progress[currentUser.code][selectedSubtopic.id].bestScore}%)
                      </span>
                    )}
                  </div>

                  {(!selectedSubtopic.questions || selectedSubtopic.questions.length === 0) ? (
                    <p className="text-sm text-slate-500 italic">
                      Det er ikke lagt inn testspørsmål for dette underemnet ennå.
                    </p>
                  ) : (
                    <div className="space-y-6">
                      {selectedSubtopic.questions.map((q, qIdx) => {
                        const chosen = quizAnswers[qIdx];
                        return (
                          <div key={q.id || qIdx} className="space-y-2.5">
                            <div className="font-semibold text-slate-900 text-sm sm:text-base whitespace-pre-line">
                              {qIdx + 1}. {q.question}
                            </div>
                            {q.imageUrl && (
                              <div className="my-2">
                                <img
                                  src={q.imageUrl}
                                  alt={`Illustrasjon til spørsmål ${qIdx + 1}`}
                                  className="max-h-64 rounded-xl border border-slate-200 bg-slate-50 p-1.5 object-contain"
                                />
                              </div>
                            )}
                            <div className="grid gap-2">
                              {q.options.map((opt, oIdx) => {
                                const isSelected = chosen === oIdx;
                                const isCorrect = q.correctIndex === oIdx;

                                let btnClass = 'border-slate-200 hover:border-blue-400 hover:bg-slate-50 text-slate-800';
                                if (!quizSubmitted && isSelected) {
                                  btnClass = 'border-blue-600 bg-blue-50 text-blue-950 font-medium';
                                } else if (quizSubmitted) {
                                  if (isCorrect) {
                                    btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                                  } else if (isSelected && !isCorrect) {
                                    btnClass = 'border-red-400 bg-red-50 text-red-950';
                                  } else {
                                    btnClass = 'border-slate-200 opacity-70';
                                  }
                                }

                                return (
                                  <button
                                    key={oIdx}
                                    type="button"
                                    disabled={quizSubmitted}
                                    onClick={() => setQuizAnswers({ ...quizAnswers, [qIdx]: oIdx })}
                                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition flex items-center justify-between gap-3 ${btnClass}`}
                                  >
                                    <span>{opt}</span>
                                    {quizSubmitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                                    {quizSubmitted && isSelected && !isCorrect && <X className="w-4 h-4 text-red-600 shrink-0" />}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}

                      {!quizSubmitted ? (
                        <div className="pt-2">
                          <button
                            type="button"
                            disabled={Object.keys(quizAnswers).length < selectedSubtopic.questions.length}
                            onClick={handleSubmitQuiz}
                            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold text-sm transition shadow-sm"
                          >
                            Lever slutt-test ({Object.keys(quizAnswers).length}/{selectedSubtopic.questions.length} besvart)
                          </button>
                        </div>
                      ) : (
                        (() => {
                          const total = selectedSubtopic.questions.length;
                          const correct = selectedSubtopic.questions.filter((q, idx) => quizAnswers[idx] === q.correctIndex).length;
                          const pct = Math.round((correct / total) * 100);
                          const passed = pct >= 80;

                          return (
                            <div className={`p-5 rounded-xl border ${
                              passed ? 'bg-emerald-50 border-emerald-300' : 'bg-amber-50 border-amber-300'
                            }`}>
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                  <div className={`font-bold text-base ${passed ? 'text-emerald-900' : 'text-amber-900'}`}>
                                    {passed ? 'Gratulerer! Slutt-testen er bestått.' : 'Ikke helt i mål ennå – prøv igjen!'}
                                  </div>
                                  <p className="text-sm text-slate-700 mt-0.5">
                                    Du fikk <strong>{correct} av {total}</strong> riktig ({pct} %). Kravet for bestått er 80 %.
                                  </p>
                                </div>

                                <button
                                  type="button"
                                  onClick={handleRetryQuiz}
                                  className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-semibold flex items-center gap-1.5 shrink-0"
                                >
                                  <RotateCcw className="w-4 h-4" />
                                  <span>Ta testen på nytt</span>
                                </button>
                              </div>
                            </div>
                          );
                        })()
                      )}
                    </div>
                  )}
                </div>

                {/* Neste underemne-navigasjon */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => openTopic(selectedTopic.id)}
                    className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-semibold flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Tilbake til alle 15 underemner</span>
                  </button>

                  {selectedSubtopic.number < 15 && (
                    <button
                      onClick={() => {
                        const nextSub = selectedTopic.subtopics.find(s => s.number === selectedSubtopic.number + 1);
                        if (nextSub) openSubtopic(selectedTopic.id, nextSub.id);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-sm font-semibold flex items-center gap-1.5"
                    >
                      <span>Neste underemne ({selectedSubtopic.number + 1})</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== ADMIN: ELEVKODER & FREMDRIFT ==================== */}
        {view === 'admin_students' && isAdmin && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-6 h-6 text-amber-600" />
                Elevkoder og fremdriftsoversikt
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Opprett og administrer elevkoder uten personopplysninger, og følg med på hvilke underemner hver elevkode har lest og bestått.
              </p>
            </div>

            {/* Opprett ny elevkode */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-base font-bold text-slate-900 mb-3">Opprett ny elevkode</h2>
              {adminStudentError && (
                <div className="mb-3 text-xs text-red-600 font-medium">{adminStudentError}</div>
              )}
              <form onSubmit={handleAddStudent} className="grid sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  placeholder="Elevkode (f.eks. EKOM04)"
                  value={newStudentCode}
                  onChange={(e) => setNewStudentCode(e.target.value)}
                  className="px-3.5 py-2 text-sm rounded-xl border border-slate-300 uppercase"
                />
                <input
                  type="text"
                  placeholder="Passord (f.eks. 4321)"
                  value={newStudentPass}
                  onChange={(e) => setNewStudentPass(e.target.value)}
                  className="px-3.5 py-2 text-sm rounded-xl border border-slate-300"
                />
                <input
                  type="text"
                  placeholder="Internt notat (valgfritt)"
                  value={newStudentNote}
                  onChange={(e) => setNewStudentNote(e.target.value)}
                  className="px-3.5 py-2 text-sm rounded-xl border border-slate-300"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Legg til elevkode</span>
                </button>
              </form>
            </div>

            {/* Fremdriftsmatrise */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                  Fremdrift per elevkode – {selectedTopic.title}
                </h2>
                <div className="flex items-center gap-4 text-xs text-slate-600">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> Bestått test</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-400 inline-block" /> Lest fagstoff</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-slate-200 inline-block" /> Ikke åpnet</span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-2.5 pr-4 font-semibold">Elevkode</th>
                      <th className="py-2.5 px-3 font-semibold">Passord</th>
                      <th className="py-2.5 px-3 font-semibold">Fullført</th>
                      <th className="py-2.5 px-3 font-semibold">Underemne 1–15</th>
                      <th className="py-2.5 pl-3 text-right font-semibold">Handling</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {students.map((st) => {
                      const completed = selectedTopic.subtopics.filter(
                        s => getSubtopicStatus(st.code, s.id) === 'completed'
                      ).length;

                      return (
                        <tr key={st.code} className="hover:bg-slate-50">
                          <td className="py-3 pr-4">
                            <div className="font-bold text-slate-900">{st.code}</div>
                            {st.note && <div className="text-xs text-slate-400">{st.note}</div>}
                          </td>
                          <td className="py-3 px-3 font-mono text-xs text-slate-600">{st.password}</td>
                          <td className="py-3 px-3 font-semibold text-slate-800">{completed} / 15</td>
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-1">
                              {selectedTopic.subtopics.map((sub) => {
                                const status = getSubtopicStatus(st.code, sub.id);
                                const score = progress[st.code]?.[sub.id]?.bestScore;
                                let bg = 'bg-slate-200 text-slate-600';
                                if (status === 'completed') bg = 'bg-emerald-500 text-white';
                                else if (status === 'in_progress') bg = 'bg-amber-400 text-slate-900';

                                return (
                                  <span
                                    key={sub.id}
                                    title={`${sub.number}. ${sub.title} – ${
                                      status === 'completed'
                                        ? `Bestått (${score || 100}%)`
                                        : status === 'in_progress'
                                        ? 'Lest'
                                        : 'Ikke startet'
                                    }`}
                                    className={`w-6 h-6 rounded text-[11px] font-bold flex items-center justify-center ${bg}`}
                                  >
                                    {sub.number}
                                  </span>
                                );
                              })}
                            </div>
                          </td>
                          <td className="py-3 pl-3 text-right">
                            <button
                              onClick={() => handleDeleteStudent(st.code)}
                              className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"
                              title="Slett elevkode"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
