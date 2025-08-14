import { create } from 'zustand'
import { User } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'

interface AuthState {
  user: User | null
  userProfile: any | null
  isLoading: boolean
  isAdmin: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, fullName: string) => Promise<void>
  signOut: () => Promise<void>
  setUser: (user: User | null) => void
  setUserProfile: (profile: any) => void
  checkAuth: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  userProfile: null,
  isLoading: true,
  isAdmin: false,

  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    
    if (error) throw error
    
    if (data.user) {
      const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('id', data.user.id)
        .single()
      
      set({ 
        user: data.user, 
        userProfile: profile,
        isAdmin: profile?.role === 'admin'
      })
    }
  },

  signUp: async (email: string, password: string, fullName: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })
    
    if (error) throw error
    
    if (data.user) {
      await supabase.from('users').insert({
        id: data.user.id,
        email: data.user.email!,
        full_name: fullName,
        role: 'user'
      })
    }
  },

  signOut: async () => {
    await supabase.auth.signOut()
    set({ user: null, userProfile: null, isAdmin: false })
  },

  setUser: (user: User | null) => {
    set({ user })
  },

  setUserProfile: (profile: any) => {
    set({ 
      userProfile: profile,
      isAdmin: profile?.role === 'admin'
    })
  },

  checkAuth: async () => {
    set({ isLoading: true })
    
    const { data: { user } } = await supabase.auth.getUser()
    
    if (user) {
      const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single()
      
      set({ 
        user, 
        userProfile: profile,
        isAdmin: profile?.role === 'admin'
      })
    }
    
    set({ isLoading: false })
  },
}))