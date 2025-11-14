import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { mockProfiles } from '../lib/mockData'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [authState, setAuthState] = useState('idle') // idle | loading | mock | ready | error

  useEffect(() => {
    if (!supabase) {
      setAuthState('mock')
      return
    }

    setAuthState('loading')

    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
      setAuthState('ready')
    })

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function signIn(email) {
    if (!supabase) {
      setUser(mockProfiles[0])
      setAuthState('mock')
      return { mock: true }
    }

    const { error } = await supabase.auth.signInWithOtp({ email })
    if (error) {
      setAuthState('error')
      return { error }
    }

    setAuthState('ready')
    return {}
  }

  async function signOut() {
    if (!supabase) {
      setUser(null)
      return
    }
    await supabase.auth.signOut()
  }

  const value = useMemo(
    () => ({ user, authState, signIn, signOut, isMock: authState === 'mock' }),
    [user, authState]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return ctx
}

