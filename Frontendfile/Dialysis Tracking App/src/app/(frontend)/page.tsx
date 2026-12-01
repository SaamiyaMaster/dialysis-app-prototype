
import LogPDApp from './LogPDApp'
import { getCurrentUser } from '@/lib/app-auth'
import { createClient } from '@/lib/supabase/server'
import type { MoodEntryView } from './actions'

export default async function HomePage() {
  const user = await getCurrentUser()

  let moodEntries: MoodEntryView[] = []

  if (user) {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from('mood_entries')
      .select('id, entry_date, mood, energy, notes, created_at')
      .eq('user_id', user.id)
      .order('entry_date', { ascending: false })
.order('created_at', { ascending: false })
.limit(100)

    if (error) {
      console.error('Unable to retrieve mood entries:', error.code)
    } else if (data) {
      moodEntries = data.map((entry) => ({
        id: entry.id,
        date: entry.entry_date,
        mood: entry.mood as MoodEntryView['mood'],
        energy: entry.energy as MoodEntryView['energy'],
        note: entry.notes,
        createdAt: entry.created_at,
      }))
    }
  }

  return (
    <LogPDApp
      initialEmergencyContacts={[]}
      initialMoodEntries={moodEntries}
      initialPlan={null}
      initialUser={
        user
          ? {
              dateOfBirth: user.dateOfBirth,
              email: user.email,
              healthcareProvider: user.healthcareProvider,
              id: user.id,
              name: user.name,
              notificationsEnabled: user.notificationsEnabled,
            }
          : null
      }
    />
  )
}
