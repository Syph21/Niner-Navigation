import React, { useEffect, useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import { useSegments, useRouter } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { Stack } from 'expo-router'
import { useSupabase } from '../lib/supabase-context'
import { useAuthStore } from '../lib/auth-store'

export default function RootLayout() {
  const router = useRouter()
  const { supabase } = useSupabase()
  const { setUser, setHydrated, isHydrated, isAuthenticated, mode } = useAuthStore()
  const [isReady, setIsReady] = useState(false)
  const segments = useSegments()

  // -------------------------------------------------------------------------
  // Hydration: check persisted session on mount
  // -------------------------------------------------------------------------
  useEffect(() => {
    ;(async () => {
      await SplashScreen.preventAutoHideAsync()

      try {
        const { data } = await supabase.auth.getSession()
        if (data?.session) {
          setUser({
            id: data.session.user.id,
            email: data.session.user.email ?? null,
          })
        }
      } catch (e) {
        // No persisted session – that's fine
      }

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((event, newSession) => {
        if (newSession) {
          setUser({
            id: newSession.user.id,
            email: newSession.user.email ?? null,
          })
        } else if (event === 'SIGNED_OUT') {
          setUser(null)
        }
      })

      setHydrated()
      setIsReady(true)
      SplashScreen.hideAsync().catch(() => {})

      return () => {
        subscription.unsubscribe()
      }
    })()
  }, [supabase, setUser, setHydrated])

  // -------------------------------------------------------------------------
  // Route guard: redirect only after hydration is complete
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (!isHydrated) return

    const segment = Array.isArray(segments) ? segments[0] : segments
    const isAuthRoute = segment === 'login' || segment === 'index'
    const isTabRoute = segment?.startsWith('(tabs)') ?? false

    if (isAuthenticated) {
      // Authenticated users should not land on login/index
      if (isAuthRoute) {
        router.replace('/(tabs)/map')
      }
    } else {
      // Unauthenticated users can only access login/index
      if (!isAuthRoute && !isTabRoute) {
        router.replace('/login')
      }
    }
  }, [isHydrated, isAuthenticated, router, segments])

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------
  if (!isHydrated) {
    return (
      <>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }} id="root">
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="building-detail/[buildingId]" />
        </Stack>
      </>
    )
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }} id="root">
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="building-detail/[buildingId]" />
      </Stack>
    </>
  )
}