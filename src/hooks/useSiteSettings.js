import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export function useSiteSettings() {
  const [settings, setSettings] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchSettings() {
      try {
        const { data, error } = await supabase
          .from('site_settings')
          .select('key, value')

        if (error) throw error

        const settingsMap = data.reduce((acc, curr) => {
          acc[curr.key] = curr.value
          return acc
        }, {})

        setSettings(settingsMap)
      } catch (err) {
        console.error('Error fetching site settings:', err.message)
        setError(err)
      } finally {
        setLoading(false)
      }
    }

    fetchSettings()
  }, [])

  return { settings, loading, error }
}
