'use client'
import { ExamMode } from '@/components/train/ExamMode'
export default function ExamPage() {
  return (
    <div className="min-h-screen bg-green-900 flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold text-white mb-8">Exam Mode</h1>
      <ExamMode />
    </div>
  )
}
