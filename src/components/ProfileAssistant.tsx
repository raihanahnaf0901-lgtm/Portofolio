import { useEffect, useRef, useState } from 'react';
import { ChatCircleDots, PaperPlaneTilt, X } from '@phosphor-icons/react';
import {
  ACHIEVEMENTS,
  ANIMATION_WORKS,
  CLIENT_PARTNERS,
  LEADERSHIP,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/profile';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  time: string;
}

const QUICK_PROMPTS = [
  'Kamu siapa?',
  'Ringkas Aplikasi Rainara',
  'Apa prestasi nasional Raihan?',
  'Tech stack utama Raihan?',
] as const;

function currentClock(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}.${String(now.getMinutes()).padStart(2, '0')}`;
}

function answerFromCv(rawQuery: string): string {
  const q = rawQuery.toLowerCase();

  if (q.includes('rainara') || q.includes('desa kita') || q.includes('ble') || q.includes('webrtc')) {
    const rainara = PROJECTS[0];
    return `${rainara.title} (${rainara.period}) adalah aplikasi mobile Android privat buatan Raihan secara end-to-end: antarmuka Flutter + modul native Kotlin BLE smartwatch & Health Connect, game 2D real-time Desa Kita (Flame Engine + suara WebRTC STUN/TURN), REST API Laravel Sanctum + MariaDB + PHPUnit, dan deployment privat via Apache + Tailscale Serve HTTPS.`;
  }

  if (q.includes('sintas')) {
    return 'SINTAS (Sistem Informasi Nilai Tugas dan Aktivitas Siswa) adalah aplikasi web manajemen akademik kolaboratif berbasis Laravel dan React. Raihan mengerjakan sisi Backend: migrations basis data, seeders data uji, dan autentikasi API. Video demo SINTAS dapat ditonton langsung melalui tombol Tonton Demo (YouTube) di kartu SINTAS.';
  }

  if (
    q.includes('voting') ||
    q.includes('gelar') ||
    (q.includes('osis') && (q.includes('web') || q.includes('proyek') || q.includes('firebase')))
  ) {
    return 'Raihan membangun 2 sistem e-voting berbasis Firebase: (1) Website Pemilihan Ketua OSIS SMKN 1 Dukuhturi 2026/2027 dengan validasi NIS & Firebase Firestore yang diliput situs resmi sekolah, dan (2) Website Voting Gelar Siswa Kelas 2026 (19 kategori, 36 siswa, portal pemilih & admin terpisah, filter gender otomatis, cascading winner) yang dapat diakses live di voting-kelas-2026.web.app.';
  }

  if (
    q.includes('video') ||
    q.includes('animasi') ||
    q.includes('motion') ||
    q.includes('klien') ||
    q.includes('client') ||
    q.includes('pelita') ||
    q.includes('sbmps') ||
    q.includes('yuhlez') ||
    q.includes('tiktok') ||
    q.includes('instagram') ||
    q.includes('reel')
  ) {
    return `Selain proyek software, Raihan telah berkolaborasi dengan ${CLIENT_PARTNERS.map((c) => c.name).join(' dan ')} untuk memproduksi ${ANIMATION_WORKS.length} karya video animasi (1 video untuk Pelita Indonesia/SBMPS dan 5 video 3D/motion dalam format galeri deck kartu untuk YUHLEZ Software House). Kamu bisa memutar cuplikan langsung di bagian Video Animasi pada Selected Works.`;
  }

  if (q.includes('demo') || q.includes('youtube') || q.includes('link') || q.includes('live') || q.includes('tautan')) {
    return 'Tautan proyek yang tersedia di bagian Selected Works: Demo SINTAS di YouTube, Liputan Resmi Website Pemilihan Ketua OSIS di situs SMKN 1 Dukuhturi, Website Live Voting Gelar Siswa Kelas (voting-kelas-2026.web.app), serta 5 video animasi klien di TikTok (@sbmps.id) dan Instagram Reels (@yuhlez).';
  }

  if (q.includes('prestasi') || q.includes('medali') || q.includes('piagam') || q.includes('juara') || q.includes('olimpiade')) {
    return (
      ACHIEVEMENTS.map(
        (a) =>
          `${a.medal} (${a.predicate}) ${a.field} di ${a.event} (${a.date}, No. Piagam ${a.certificateNumber})`
      ).join('; ') + '. Salinan piagam PDF resmi tersedia di bagian Prestasi & Piagam Nasional.'
    );
  }

  if (q.includes('organisasi') || q.includes('duta') || q.includes('osis') || q.includes('kepemimpinan') || q.includes('pengalaman')) {
    return (
      LEADERSHIP.map(
        (item) => `${item.period}: ${item.role} (${item.organization})`
      ).join(' | ') + '.'
    );
  }

  if (
    q.includes('skill') ||
    q.includes('keahlian') ||
    q.includes('stack') ||
    q.includes('teknologi') ||
    q.includes('backend') ||
    q.includes('mobile') ||
    q.includes('rust') ||
    q.includes('laravel') ||
    q.includes('flutter')
  ) {
    return SKILL_GROUPS.map(
      (g) => `${g.category}: ${g.items.map((i) => i.name).join(', ')}`
    ).join(' · ');
  }

  if (q.includes('proyek') || q.includes('portofolio') || q.includes('karya')) {
    return `Ada ${PROJECTS.length} proyek software utama (${PROJECTS.map((p) => p.title).join(', ')}) serta ${ANIMATION_WORKS.length} karya video animasi klien untuk Pelita Indonesia (SBMPS) dan YUHLEZ Software House. Klik tab kategori atau VIEW DETAILS pada bagian Selected Works untuk melihat rinciannya.`;
  }

  if (q.includes('pendidikan') || q.includes('sekolah') || q.includes('smk') || q.includes('lahir') || q.includes('tegal')) {
    return `${PROFILE.fullName} lahir di ${PROFILE.birthPlaceDateFull}, berdomisili di ${PROFILE.domicile}, dan menempuh pendidikan di ${PROFILE.education.school} (${PROFILE.education.period}) jurusan ${PROFILE.education.major}.`;
  }

  if (q.includes('kontak') || q.includes('hubungi') || q.includes('email') || q.includes('github') || q.includes('linkedin')) {
    return `Kamu dapat menghubungi Raihan lewat email ${PROFILE.contact.email}, GitHub (${PROFILE.contact.githubHandle}), LinkedIn (${PROFILE.contact.linkedinName}), atau langsung melalui formulir Contact Me di bagian bawah halaman.`;
  }

  if (q.includes('siapa') || q.includes('profil') || q.includes('halo') || q.includes('hai')) {
    return `Saya Raihan Assistant, asisten otomatis berbasis data CV ${PROFILE.fullName}, siswa ${PROFILE.schoolShort} (${PROFILE.education.period}) yang fokus pada Web, Mobile Android, Backend API, dan kepemimpinan organisasi.`;
  }

  return 'Informasi tersebut belum tersedia di data CV portofolio ini. Kamu bisa menanyakan profil Raihan, 4 proyek software (Rainara, SINTAS, E-Voting OSIS, Voting Kelas), 6 karya video animasi klien (Pelita/SBMPS & YUHLEZ), prestasi nasional, pengalaman OSIS/Duta, atau tech stack.';
}

export function ProfileAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Halo! Saya Raihan Assistant (respon otomatis berbasis data CV). Ada yang bisa saya bantu terkait portofolio, pengalaman, prestasi, atau proyek Raihan?',
      time: currentClock(),
    },
  ]);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listEndRef = useRef<HTMLDivElement>(null);
  const replyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, thinking, open]);

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || thinking) return;

    const stamp = Date.now().toString(36);
    const time = currentClock();
    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, sender: 'user', text: trimmed, time },
    ]);
    setInput('');

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const replyText = answerFromCv(trimmed);

    if (reducedMotion) {
      setMessages((prev) => [
        ...prev,
        { id: `a-${stamp}`, sender: 'assistant', text: replyText, time: currentClock() },
      ]);
      return;
    }

    setThinking(true);
    replyTimerRef.current = window.setTimeout(() => {
      setThinking(false);
      setMessages((prev) => [
        ...prev,
        { id: `a-${stamp}`, sender: 'assistant', text: replyText, time: currentClock() },
      ]);
    }, 320);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <div className="no-print fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      {open && (
        <div
          id="raihan-assistant-panel"
          role="dialog"
          aria-label="Raihan Assistant"
          className="mb-3 flex max-h-[76dvh] w-[min(92vw,390px)] flex-col overflow-hidden rounded-2xl border border-divider bg-surface shadow-2xl"
        >
          <div className="flex items-center justify-between gap-3 border-b border-divider bg-surface px-4 py-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy font-mono text-xs font-bold text-white"
              >
                AI
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-ink">
                  Raihan Assistant
                </p>
                <p className="truncate font-mono text-[11px] text-maroon-ink">
                  Asisten CV Otomatis
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="Tutup Raihan Assistant"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors duration-150 hover:bg-surface-subtle hover:text-ink"
            >
              <X size={18} weight="regular" aria-hidden="true" />
            </button>
          </div>

          <div
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto bg-paper p-4 text-sm"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    msg.sender === 'user'
                      ? 'rounded-br-sm bg-navy text-white'
                      : 'rounded-bl-sm border border-divider bg-surface text-ink-body shadow-xs'
                  }`}
                >
                  <p>{msg.text}</p>
                  <p
                    className={`mt-1 font-mono text-[10px] ${
                      msg.sender === 'user' ? 'text-white/80' : 'text-ink-muted'
                    }`}
                  >
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}

            {thinking && (
              <div className="flex justify-start">
                <div
                  aria-label="Sedang menyiapkan jawaban"
                  className="inline-flex items-center gap-1 rounded-2xl rounded-bl-sm border border-divider bg-surface px-3.5 py-3"
                >
                  <span className="assistant-dot h-1.5 w-1.5 rounded-full bg-ink-muted" />
                  <span
                    className="assistant-dot h-1.5 w-1.5 rounded-full bg-ink-muted"
                    style={{ animationDelay: '150ms' }}
                  />
                  <span
                    className="assistant-dot h-1.5 w-1.5 rounded-full bg-ink-muted"
                    style={{ animationDelay: '300ms' }}
                  />
                </div>
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          <div className="border-t border-divider bg-surface px-3.5 py-2.5">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendQuestion(prompt)}
                  className="inline-flex min-h-11 items-center rounded-full border border-border-control/55 bg-paper px-3 text-xs font-medium text-navy-ink transition-colors duration-150 hover:border-navy-ink hover:bg-navy-tint"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-divider bg-surface p-3"
          >
            <label htmlFor="assistant-input" className="sr-only">
              Tulis pertanyaan tentang profil Raihan
            </label>
            <input
              ref={inputRef}
              id="assistant-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tanya proyek, prestasi, atau stack..."
              className="min-h-11 min-w-0 flex-1 rounded-xl border border-border-control bg-paper px-3.5 text-base text-ink placeholder:text-ink-muted sm:text-sm"
            />
            <button
              type="submit"
              disabled={thinking || input.trim().length === 0}
              aria-label="Kirim pertanyaan"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white transition-colors duration-150 hover:bg-maroon disabled:opacity-50"
            >
              <PaperPlaneTilt size={18} weight="regular" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {/* Video 2 Floating Circular Trigger Button with Maroon AI Badge */}
      <div className="flex justify-end">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="raihan-assistant-panel"
          aria-label={
            open ? 'Tutup Raihan Assistant' : 'Buka Raihan Assistant'
          }
          className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white shadow-[0_10px_28px_rgba(15,30,61,0.3)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-maroon"
        >
          <ChatCircleDots size={24} weight="regular" aria-hidden="true" />
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-maroon px-1 font-mono text-[10px] font-bold text-white ring-2 ring-paper"
          >
            AI
          </span>
        </button>
      </div>
    </div>
  );
}
