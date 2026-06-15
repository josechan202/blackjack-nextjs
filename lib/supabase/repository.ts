import { createClient } from './client'

export async function saveDrillResult(drillType: string, systemName: string, accuracy: number, avgMs?: number) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    await supabase.from('drill_results').insert({
      user_id: user.id, drill_type: drillType, system_name: systemName, accuracy, avg_ms: avgMs
    })
  } catch {
    // Silently fail when Supabase is not configured
  }
}

export async function saveCertification(systemName: string, tier: string) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    await supabase.from('certifications').upsert({
      user_id: user.id, system_name: systemName, tier, earned_at: new Date().toISOString()
    })
  } catch {
    // Silently fail when Supabase is not configured
  }
}
