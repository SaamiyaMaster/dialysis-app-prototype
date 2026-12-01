import LogPDApp from './LogPDApp'
import { getCurrentUser } from '@/lib/app-auth'

export default async function HomePage() {
  const user = await getCurrentUser()

  return (
    <LogPDApp
      initialEmergencyContacts={[]}
      initialMoodEntries={[]}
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