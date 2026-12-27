import { BookOpen, Calculator, FileSearch, Languages, LayoutDashboard, MessageCircle, ShieldAlert, Users, ClipboardCheck } from 'lucide-react'
import type { PlatformModule } from '../types'

export const MODULES: PlatformModule[] = [
  { slug: 'learn', name: 'Insurance Awareness and Interactive Learning', shortName: 'Learn', icon: BookOpen, status: 'planned',
    description: 'Short lessons that explain how life insurance works, in everyday language.',
    planned: ['Lessons on term, endowment and other policy types', 'Short quizzes to check understanding', 'Learning progress on your dashboard'] },
  { slug: 'assistant', name: 'AI-Powered Personalized Insurance Assistant', shortName: 'AI assistant', icon: MessageCircle, status: 'planned',
    description: 'Ask insurance questions and get answers grounded in cited source material.',
    planned: ['Answers retrieved from a reviewed knowledge base', 'Sources shown with each answer', 'Clear limits: guidance, not financial advice'] },
  { slug: 'languages', name: 'Multilingual Insurance Accessibility', shortName: 'Languages', icon: Languages, status: 'planned',
    description: 'Insurance guidance in Indian regional languages.',
    planned: ['Choose your preferred language', 'Translated lessons and explanations', 'Original English wording kept alongside'] },
  { slug: 'policy-analyzer', name: 'AI-Based Policy PDF Analyzer', shortName: 'Policy analyzer', icon: FileSearch, status: 'planned',
    description: 'Upload a policy PDF and see its key terms, exclusions and dates explained.',
    planned: ['Upload with explicit consent', 'Summary linked to page numbers', 'Delete your document at any time'] },
  { slug: 'calculator', name: 'Personalized Insurance Protection Calculator', shortName: 'Protection calculator', icon: Calculator, status: 'planned',
    description: 'Estimate how much life cover your household may need.',
    planned: ['Transparent formula with every assumption shown', 'Income, loans, dependants and existing cover', 'An estimate to discuss, not a product recommendation'] },
  { slug: 'claims', name: 'Insurance Claim Guidance Assistant', shortName: 'Claim guidance', icon: ClipboardCheck, status: 'planned',
    description: 'Know which steps and documents a life insurance claim usually needs.',
    planned: ['Step-by-step claim checklist', 'Document list by claim type', 'Where to raise a grievance'] },
  { slug: 'dashboard', name: 'Personalized User Dashboard', shortName: 'Dashboard', icon: LayoutDashboard, status: 'foundation',
    description: 'One place for your learning, assessments and recent activity.',
    planned: ['Saved profile with consent', 'Assessment history', 'Activity timeline'] },
  { slug: 'fraud-alerts', name: 'Fraud Detection and Suspicious Activity Alerts', shortName: 'Fraud alerts', icon: ShieldAlert, status: 'planned',
    description: 'Spot warning signs in suspicious insurance calls, messages and offers.',
    planned: ['Check a message for known warning signs', 'Reasons shown for each flag', 'Links to official reporting channels'] },
  { slug: 'community', name: 'Insurance Community and People Connection', shortName: 'Community', icon: Users, status: 'planned',
    description: 'Ask questions and learn from other people’s experiences.',
    planned: ['Questions and discussions', 'Moderation and reporting tools', 'No sharing of personal policy details'] },
]

export const modulePath = (m: PlatformModule) => (m.slug === 'dashboard' ? '/dashboard' : `/dashboard/modules/${m.slug}`)
