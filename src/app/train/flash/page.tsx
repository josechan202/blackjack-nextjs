'use client'
import { FlashDrill } from '@/components/train/FlashDrill'
export default function FlashDrillPage() {
  return (
    <div className="min-h-screen bg-green-900 flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold text-white mb-8">Flash Drill</h1>
      <FlashDrill />
    </div>
  )
}
