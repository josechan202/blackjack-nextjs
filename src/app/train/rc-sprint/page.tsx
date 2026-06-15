'use client'
import { RCSprint } from '@/components/train/RCSprint'
export default function RCSprintPage() {
  return (
    <div className="min-h-screen bg-green-900 flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold text-white mb-8">RC Sprint</h1>
      <RCSprint />
    </div>
  )
}
