'use server'

import { getCurrentUser, loginAppUser, logoutAppUser } from '@/lib/app-auth'
import { createClient } from '@/lib/supabase/server'

export type AppUserView = {
  id: string
  email: string
  name: string
  dateOfBirth?: string | null
  healthcareProvider?: string | null
  notificationsEnabled?: boolean | null
}

export type PlanView = {
  recommendation: string
  reminders: {
    time: string
    label: string
    enabled: boolean
  }[]
}

export type MoodEntryView = {
  date: string
  energy: 'low' | 'steady' | 'good'
  id: string
  mood: 'great' | 'good' | 'okay' | 'low' | 'difficult'
  note?: string | null
}

export type EmergencyContactView = {
  automaticAfterHours: number
  automaticContact: boolean
  contactOrder: number
  firstName: string
  id: string
  lastName: string
  phone: string
}

type ActionResult<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; error: string }

function userView(user: {
  id: string
  email: string
  name: string
  dateOfBirth?: string | null
  healthcareProvider?: string | null
  notificationsEnabled?: boolean | null
}): AppUserView {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    dateOfBirth: user.dateOfBirth,
    healthcareProvider: user.healthcareProvider,
    notificationsEnabled: user.notificationsEnabled,
  }
}

function cleanText(value: unknown, max: number) {
  return typeof value === 'string'
    ? value.trim().slice(0, max)
    : ''
}

// LOGIN

export async function loginAction(input: {
  email: string
  password: string
}): Promise<ActionResult<AppUserView>> {
  const email = cleanText(input.email, 254).toLowerCase()
  const password = input.password

  if (!email || !password) {
    return {
      ok: false,
      error: 'Enter your email and password.',
    }
  }

  try {
    const user = await loginAppUser(email, password)

    return {
      ok: true,
      data: userView(user),
    }
  } catch {
    return {
      ok: false,
      error: 'Unable to log in. Check your email and password.',
    }
  }
}

// ACCOUNT CREATION

export async function signupAction(input: {
  email: string
  name: string
  password: string
}): Promise<ActionResult<AppUserView>> {
  const email = cleanText(input.email, 254).toLowerCase()
  const name = cleanText(input.name, 100)
  const password = input.password

  if (!email || !name || password.length < 6) {
    return {
      ok: false,
      error: 'Complete all fields using a password of at least 6 characters.',
    }
  }

  try {
    const supabase = await createClient()

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name },
      },
    })

    if (error || !data.user) {
      return {
        ok: false,
        error: error?.message ?? 'Unable to create account.',
      }
    }

    if (!data.session) {
      return {
        ok: false,
        error: 'Please check your email to confirm your account, then log in.',
      }
    }

    return {
      ok: true,
      data: userView({
        id: data.user.id,
        email: data.user.email ?? email,
        name,
        dateOfBirth: null,
        healthcareProvider: null,
        notificationsEnabled: false,
      }),
    }
  } catch {
    return {
      ok: false,
      error: 'Unable to connect to Supabase.',
    }
  }
}

// LOGOUT

export async function logoutAction(): Promise<ActionResult> {
  try {
    await logoutAppUser()

    return {
      ok: true,
      data: undefined,
    }
  } catch {
    return {
      ok: false,
      error: 'Unable to log out.',
    }
  }
}

// PROFILE

export async function saveProfileAction(input: {
  dateOfBirth: string
  healthcareProvider: string
  name: string
  notificationsEnabled?: boolean
}): Promise<ActionResult<AppUserView>> {
  const user = await getCurrentUser()

  if (!user) {
    return {
      ok: false,
      error: 'Please sign in again.',
    }
  }

  return {
    ok: false,
    error: 'Profile storage has not been connected to Supabase yet.',
  }
}

// TREATMENT PLAN

export async function savePlanAction(
  recommendationInput: string
): Promise<ActionResult<PlanView>> {
  const user = await getCurrentUser()

  if (!user) {
    return {
      ok: false,
      error: 'Please sign in again.',
    }
  }

  return {
    ok: false,
    error: 'Treatment plan storage has not been connected to Supabase yet.',
  }
}

// NOTIFICATIONS

export async function setNotificationsAction(
  enabled: boolean
): Promise<ActionResult<boolean>> {
  const user = await getCurrentUser()

  if (!user) {
    return {
      ok: false,
      error: 'Please sign in again.',
    }
  }

  return {
    ok: false,
    error: 'Notification settings have not been connected to Supabase yet.',
  }
}

// MOOD ENTRIES

export async function saveMoodAction(input: {
  date: string
  energy: string
  mood: string
  note: string
}): Promise<ActionResult<MoodEntryView>> {
  const user = await getCurrentUser()

  if (!user) {
    return {
      ok: false,
      error: 'Please sign in again.',
    }
  }

  return {
    ok: false,
    error: 'Mood storage has not been connected to Supabase yet.',
  }
}

// EMERGENCY CONTACTS

export async function addEmergencyContactAction(input: {
  automaticAfterHours: number
  firstName: string
  lastName: string
  phone: string
}): Promise<ActionResult<EmergencyContactView>> {
  const user = await getCurrentUser()

  if (!user) {
    return {
      ok: false,
      error: 'Please sign in again.',
    }
  }

  return {
    ok: false,
    error: 'Emergency contact storage has not been connected to Supabase yet.',
  }
}

export async function toggleEmergencyContactAction(
  id: string,
  enabled: boolean
): Promise<ActionResult<boolean>> {
  const user = await getCurrentUser()

  if (!user) {
    return {
      ok: false,
      error: 'Please sign in again.',
    }
  }

  return {
    ok: false,
    error: 'Emergency contact settings have not been connected to Supabase yet.',
  }
}

// CLEAR USER DATA

export async function clearAllDataAction(): Promise<ActionResult> {
  const user = await getCurrentUser()

  if (!user) {
    return {
      ok: false,
      error: 'Please sign in again.',
    }
  }

  return {
    ok: false,
    error: 'Data deletion has not been connected to Supabase yet.',
  }
}