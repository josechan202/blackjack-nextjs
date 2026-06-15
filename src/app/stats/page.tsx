'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

interface Certification {
  id: string
  system_name: string
  tier: string
  earned_at: string
}

interface DrillResult {
  id: string
  drill_type: string
  system_name: string
  accuracy: number
  avg_ms?: number
  created_at: string
}

export default function StatsPage() {
  const [certs, setCerts] = useState<Certification[]>([])
  const [drills, setDrills] = useState<DrillResult[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const supabase = createClient()
    Promise.all([
      supabase.from('certifications').select('*').order('earned_at', { ascending: false }),
      supabase.from('drill_results').select('*').order('created_at', { ascending: false }).limit(20)
    ]).then(([certsRes, drillsRes]) => {
      setCerts(certsRes.data ?? [])
      setDrills(drillsRes.data ?? [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-green-900 p-6">
      <div className="max-w-lg mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-white">Your Stats</h1>
        {loading && <p className="text-white/60">Loading...</p>}

        <section>
          <h2 className="text-white font-bold mb-2">Certifications</h2>
          {certs.length === 0 ? (
            <p className="text-white/50">No certifications yet — complete Exam Mode to earn one</p>
          ) : (
            certs.map(c => (
              <div key={c.id} className="bg-white/10 rounded-lg p-3 mb-2">
                <p className="text-white font-bold">{c.system_name} — <span className="capitalize">{c.tier}</span></p>
                <p className="text-white/50 text-sm">{new Date(c.earned_at).toLocaleDateString()}</p>
              </div>
            ))
          )}
        </section>

        <section>
          <h2 className="text-white font-bold mb-2">Recent Drills</h2>
          {drills.length === 0 ? (
            <p className="text-white/50">No drill history yet</p>
          ) : (
            drills.map(d => (
              <div key={d.id} className="bg-white/10 rounded-lg p-3 mb-2 flex justify-between">
                <span className="text-white">{d.drill_type} / {d.system_name}</span>
                <span className="text-green-400">{(d.accuracy * 100).toFixed(1)}%</span>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  )
}
