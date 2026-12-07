import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '42+ Virtual Internship Programs (Hindi & English)',
  description:
    'Browse 42+ structured 4-phase internships in MERN Stack, Python, Java, DSA, Data Science, AI, Machine Learning, DevOps, Cyber Security, Android, Flutter, and UI/UX.',
};

export default function InternshipsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
