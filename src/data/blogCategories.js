import { Camera, Network, Fingerprint, ShieldCheck, Hotel, Briefcase, FolderKanban } from 'lucide-react'

export const blogCategories = [
  { id: 'cctv', title: 'CCTV & Surveillance', icon: Camera, color: 'text-orange', bg: 'bg-orange/10' },
  { id: 'networking', title: 'Networking & Infrastructure', icon: Network, color: 'text-blue', bg: 'bg-blue/10' },
  { id: 'access-control', title: 'Access Control', icon: Fingerprint, color: 'text-green-500', bg: 'bg-green-500/10' },
  { id: 'fire-security', title: 'Fire & Security', icon: ShieldCheck, color: 'text-red-500', bg: 'bg-red-500/10' },
  { id: 'hotel-tech', title: 'Hotel Technology', icon: Hotel, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { id: 'it-insights', title: 'IT Insights', icon: Briefcase, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
  { id: 'case-studies', title: 'Case Studies', icon: FolderKanban, color: 'text-navy', bg: 'bg-navy/10' },
]