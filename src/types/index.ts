export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface LessonData {
  _id: string;
  title: string;
  hindiYoutubeUrl: string;
  hindiYoutubeId: string;
  hindiEducator: string;
  englishYoutubeUrl: string;
  englishYoutubeId: string;
  englishEducator: string;
  durationMinutes: number;
}

export interface NoteData {
  _id: string;
  title: string;
  pdfUrl: string;
  licenseNote: string;
}

export interface ProjectData {
  _id: string;
  title: string;
  description: string;
  deliverables: string[];
  isFinalProject: boolean;
}

export interface PhaseData {
  _id: string;
  phaseNumber: 1 | 2 | 3 | 4;
  title: string;
  summary: string;
  lessonId: LessonData;
  noteId: NoteData;
  projectId: ProjectData;
}

export interface Internship {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  category: string;
  thumbnailUrl: string;
  duration: string;
  difficulty: DifficultyLevel;
  certificateFeeInr: number;
  skills: string[];
  enrolledCount: number;
}

export interface EnrollmentProgress {
  internshipId: string | Internship;
  enrolledAt: string;
  selectedLanguage: 'hindi' | 'english';
  completedPhases: number[];
  currentPhase: number;
  isCompleted: boolean;
  completedAt?: string;
  certificateUnlocked: boolean;
  certificateId?: string;
}

export interface UserProfile {
  id: string;
  _id?: string;
  name: string;
  email: string;
  college?: string;
  githubUsername?: string;
  phone?: string;
  isEmailVerified: boolean;
  enrollments: EnrollmentProgress[];
}

export interface CertificateRecord {
  _id: string;
  certificateId: string;
  certificateNumber: string;
  studentName: string;
  internshipTitle: string;
  organizationName: string;
  issueDate: string;
  verificationUrl: string;
  qrCodeDataUrl: string;
  pdfUrl: string;
  isRevoked: boolean;
  revokedReason?: string;
}

export interface PaymentRecord {
  _id: string;
  amountInr: number;
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  status: 'created' | 'paid' | 'failed' | 'refunded';
  paidAt?: string;
  createdAt: string;
  internshipId?: { title: string; slug: string };
  userId?: { name: string; email: string };
}
