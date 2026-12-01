import 'server-only'

import { createClient } from '@/lib/supabase/server'

function userView(user: {
  id: string
  email?: string
  user_metadata: Record<string, any>
}) {
  return {
    id: user.id,
    email: user.email ?? '',
    name: user.user_metadata.name ?? '',
    dateOfBirth: null,
    healthcareProvider: null,
    notificationsEnabled: false,
  }
}

export async function getCurrentUser() {
  const supabase = await createClient()

  const { data: { user }, error } =
    await supabase.auth.getUser()

  if (error || !user) return null

  return userView(user)
}

export async function loginAppUser(
  email: string,
  password: string
) {
  const supabase = await createClient()

  const { data, error } =
    await supabase.auth.signInWithPassword({
      email,
      password,
    })

  if (error || !data.user) {
    throw new Error(error?.message ?? 'Unable to log in.')
  }

  return userView(data.user)
}

export async function logoutAppUser() {
  const supabase = await createClient()
  const { error } = await supabase.auth.signOut()

  if (error) throw error
}