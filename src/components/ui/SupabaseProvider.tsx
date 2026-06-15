'use client'
import { useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

export function SupabaseProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    try {
      const supabase = createClient()
      supabase.auth.getSession().then(({ data }) => {
        if (!data.session) {
          supabase.auth.signInAnonymously().catch(() => {})
        }
      }).catch(() => {})
    } catch {
      // Silently fail with placeholder credentials
    }
  }, [])
  return <>{children}</>
}
