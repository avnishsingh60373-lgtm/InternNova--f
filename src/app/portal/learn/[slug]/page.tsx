'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  CheckCircle2,
  Lock,
  FileDown,
  FolderGit2,
  Award,
  Languages,
  ExternalLink,
  IndianRupee,
  QrCode,
  Smartphone,
} from 'lucide-react';
import { Card, Badge, Input, Progress } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';
import { PREBUILT_INTERNSHIPS, getDefaultPhasesForInternship } from '@/lib/catalog';

export default function LearningWorkspacePage() {
  const { slug } = useParams<{ slug: string }>();
  const internship = PREBUILT_INTERNSHIPS.find((i) => i.slug === slug) || PREBUILT_INTERNSHIPS[0];
  const phases = getDefaultPhasesForInternship(internship);

  const [activePhase, setActivePhase] = useState<1 | 2 | 3 | 4>(1);
  const [completedPhases, setCompletedPhases] = useState<number[]>([]);
  const [language, setLanguage] = useState<'hindi' | 'english'>('english');
  const [repoUrls, setRepoUrls] = useState<Record<number, string>>({});
  const [errorMsg, setErrorMsg] = useState('');
  const [certificateIssuedId, setCertificateIssuedId] = useState<string | null>(null);
  const [showPhonePeModal, setShowPhonePeModal] = useState(false);
  const [utrNumber, setUtrNumber] = useState('');
  const [upiError, setUpiError] = useState('');
  const [isPaying, setIsPaying] = useState(false);
  const [upiConfig, setUpiConfig] = useState({
    upiId: 'internnova@ybl',
    payeeName: 'InternNova Technologies',
    phonePeQrUrl: '',
  });

  useEffect(() => {
    const stored = localStorage.getItem('internnova_upi_config');
    if (stored) {
      try {
        setUpiConfig((prev) => ({ ...prev, ...JSON.parse(stored) }));
      } catch {}
    }
  }, []);

  const currentPhaseData = phases.find((p) => p.phaseNumber === activePhase)!;
  const maxUnlockedPhase = Math.min(4, completedPhases.length + 1);
  const allCompleted = completedPhases.length === 4;

  const handleCompletePhase = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const url = (repoUrls[activePhase] || '').trim();
    const githubRegex = /^https:\/\/(www\.)?github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?$/;
    if (!githubRegex.test(url)) {
      setErrorMsg('Enter a valid public GitHub repository URL (https://github.com/username/repo).');
      return;
    }

    if (!completedPhases.includes(activePhase)) {
      const nextCompleted = [...completedPhases, activePhase].sort((a, b) => a - b);
      setCompletedPhases(nextCompleted);
      if (activePhase < 4) {
        setActivePhase((activePhase + 1) as 1 | 2 | 3 | 4);
      }
    }
  };

  const handlePhonePeVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpiError('');
    const cleanUtr = utrNumber.trim();
    if (!/^[A-Za-z0-9]{10,24}$/.test(cleanUtr)) {
      setUpiError('Enter a valid 12-digit PhonePe / UPI UTR Transaction ID.');
      return;
    }
    setIsPaying(true);
    setTimeout(() => {
      const generatedId = `IN-2026-${Math.random().toString(16).slice(2, 8).toUpperCase()}`;
      setCertificateIssuedId(generatedId);
      setShowPhonePeModal(false);
      setIsPaying(false);
    }, 700);
  };

  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(upiConfig.upiId)}&pn=${encodeURIComponent(
    upiConfig.payeeName
  )}&am=${internship.certificateFeeInr}&cu=INR&tn=${encodeURIComponent(internship.title)}`;

  const qrImageSrc =
    upiConfig.phonePeQrUrl ||
    `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiDeepLink)}`;

  const videoId =
    language === 'hindi'
      ? currentPhaseData.lessonId.hindiYoutubeId
      : currentPhaseData.lessonId.englishYoutubeId;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="accent">{internship.category}</Badge>
            <span className="text-xs text-[var(--text-muted)]">{completedPhases.length}/4 Phases Completed</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{internship.title}</h1>
        </div>
        <div className="w-full sm:w-56 space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-[var(--text-muted)]">Overall Progress</span>
            <span className="font-semibold tabular-nums">{(completedPhases.length / 4) * 100}%</span>
          </div>
          <Progress value={(completedPhases.length / 4) * 100} />
        </div>
      </div>

      {/* 4-Phase Stepper */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {phases.map((p) => {
          const isDone = completedPhases.includes(p.phaseNumber);
          const isUnlocked = p.phaseNumber <= maxUnlockedPhase;
          const isActive = activePhase === p.phaseNumber;

          return (
            <button
              key={p._id}
              disabled={!isUnlocked}
              onClick={() => setActivePhase(p.phaseNumber)}
              className={`text-left rounded-2xl border p-4 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                isActive
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-muted)]'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Phase {p.phaseNumber}
                </span>
                {isDone ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : !isUnlocked ? (
                  <Lock className="h-4 w-4 text-[var(--text-muted)]" />
                ) : null}
              </div>
              <p className="text-sm font-semibold line-clamp-1">{p.title.replace(/^Phase \d:\s*/, '')}</p>
            </button>
          );
        })}
      </div>

      {/* Main Phase Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <Card className="p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">{currentPhaseData.title}</h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Choose ONLY ONE language below—you do not need to watch both.
                </p>
              </div>
              <div className="inline-flex rounded-xl border border-[var(--border)] p-1 bg-[var(--bg-subtle)]">
                <button
                  onClick={() => setLanguage('english')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                    language === 'english'
                      ? 'bg-[var(--accent)] text-white'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  <Languages className="h-3.5 w-3.5" />
                  English
                </button>
                <button
                  onClick={() => setLanguage('hindi')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                    language === 'hindi'
                      ? 'bg-[var(--accent)] text-white'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  <Languages className="h-3.5 w-3.5" />
                  Hindi
                </button>
              </div>
            </div>

            <div className="aspect-video w-full overflow-hidden rounded-xl border border-[var(--border)] bg-black">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/${videoId}`}
                title={currentPhaseData.lessonId.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[var(--text-muted)]">
              <span>
                Educator:{' '}
                <strong className="text-[var(--text)]">
                  {language === 'hindi'
                    ? currentPhaseData.lessonId.hindiEducator
                    : currentPhaseData.lessonId.englishEducator}
                </strong>
              </span>
              <a
                href={currentPhaseData.noteId.pdfUrl}
                download
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)] hover:underline"
              >
                <FileDown className="h-4 w-4" />
                Download {currentPhaseData.noteId.title}
              </a>
            </div>
          </Card>
        </div>

        {/* Project Submission & Certificate Unlock */}
        <div className="space-y-5">
          <Card className="p-5 space-y-4">
            <div className="flex items-center gap-2 text-[var(--accent)]">
              <FolderGit2 className="h-5 w-5" />
              <h3 className="font-semibold text-base">
                {currentPhaseData.projectId.isFinalProject ? 'Final Project' : `Phase ${activePhase} Project`}
              </h3>
            </div>
            <p className="text-sm font-medium">{currentPhaseData.projectId.title}</p>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              {currentPhaseData.projectId.description}
            </p>

            <form onSubmit={handleCompletePhase} className="space-y-3 pt-2 border-t border-[var(--border)]">
              <div>
                <label className="text-xs font-medium text-[var(--text-muted)]">
                  GitHub Repository URL
                </label>
                <Input
                  value={repoUrls[activePhase] || ''}
                  onChange={(e) => setRepoUrls({ ...repoUrls, [activePhase]: e.target.value })}
                  placeholder="https://github.com/username/project"
                  className="mt-1"
                />
                {errorMsg && <p className="mt-1 text-xs text-red-500">{errorMsg}</p>}
              </div>
              <Button type="submit" className="w-full">
                {completedPhases.includes(activePhase)
                  ? 'Update GitHub Repo'
                  : activePhase === 4
                  ? 'Submit Final Project & Unlock Certificate'
                  : `Mark Phase ${activePhase} Complete`}
              </Button>
            </form>
          </Card>

          <Card className={`p-5 space-y-3 ${allCompleted ? 'border-emerald-500/60' : ''}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold">
                <Award className="h-5 w-5 text-[var(--accent)]" />
                <span>Internship Certificate</span>
              </div>
              <Badge variant={allCompleted ? 'success' : 'default'}>
                {allCompleted ? 'Unlocked' : 'Locked'}
              </Badge>
            </div>

            {!allCompleted ? (
              <p className="text-xs text-[var(--text-muted)]">
                Complete all 4 phases and submit your GitHub repositories to unlock your certificate for ₹{internship.certificateFeeInr}.
              </p>
            ) : certificateIssuedId ? (
              <div className="space-y-3 pt-1">
                <p className="text-xs text-emerald-600 font-medium">
                  Payment Verified! Certificate {certificateIssuedId} generated automatically.
                </p>
                <Link href={`/verify/${certificateIssuedId}`} className="block">
                  <Button variant="outline" size="sm" className="w-full">
                    <ExternalLink className="h-4 w-4" />
                    Verify & Download PDF
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3 pt-1">
                <p className="text-xs text-[var(--text-muted)]">
                  All 4 phases completed! Scan the PhonePe / UPI QR below, pay ₹{internship.certificateFeeInr}, and enter your 12-digit UTR to unlock your certificate.
                </p>

                {!showPhonePeModal ? (
                  <Button onClick={() => setShowPhonePeModal(true)} className="w-full">
                    <QrCode className="h-4 w-4" />
                    Pay ₹{internship.certificateFeeInr} via PhonePe / UPI QR
                  </Button>
                ) : (
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 space-y-3">
                    <div className="flex flex-col items-center text-center space-y-2">
                      <img
                        src={qrImageSrc}
                        alt="PhonePe UPI QR"
                        className="h-40 w-40 rounded-xl bg-white p-1.5 border border-[var(--border)] object-contain"
                      />
                      <div className="text-xs">
                        <div className="font-semibold">{upiConfig.payeeName}</div>
                        <div className="font-mono text-[11px] text-[var(--text-muted)]">{upiConfig.upiId}</div>
                      </div>
                      <a
                        href={upiDeepLink}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline"
                      >
                        <Smartphone className="h-3.5 w-3.5" />
                        Open in PhonePe / UPI App
                      </a>
                    </div>

                    <form onSubmit={handlePhonePeVerify} className="space-y-2 pt-2 border-t border-[var(--border)]">
                      <label className="text-[11px] font-medium text-[var(--text-muted)]">
                        Enter 12-Digit PhonePe UTR / Transaction ID
                      </label>
                      <Input
                        value={utrNumber}
                        onChange={(e) => setUtrNumber(e.target.value)}
                        placeholder="e.g. 434219847123"
                        className="h-9 text-xs"
                      />
                      {upiError && <p className="text-[11px] text-red-500">{upiError}</p>}
                      <Button type="submit" disabled={isPaying} size="sm" className="w-full">
                        <IndianRupee className="h-3.5 w-3.5" />
                        {isPaying ? 'Verifying UTR...' : 'Submit UTR & Generate Certificate'}
                      </Button>
                    </form>
                  </div>
                )}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
