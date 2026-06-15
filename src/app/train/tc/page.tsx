'use client'
import { TCConversion } from '@/components/train/TCConversion'
export default function TCConversionPage() {
  return (
    <div className="min-h-screen bg-green-900 flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold text-white mb-8">TC Conversion</h1>
      <TCConversion />
    </div>
  )
}
