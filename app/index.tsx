import React, { useEffect, useState } from 'react'
import { View, ActivityIndicator, StyleSheet } from 'react-native'
import * as SplashScreen from 'expo-splash-screen'
import { useRouter } from 'expo-router'
import { useAuthStore } from '../lib/auth-store'

export default function Index() {
  const router = useRouter()
  const { isHydrated, isAuthenticated } = useAuthStore()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Wait for hydration, then let RootLayout handle routing
    if (isHydrated) {
      setLoading(false)
      SplashScreen.hideAsync().catch(() => {})
    }
  }, [isHydrated])

  if (loading) {
    return (
      <View style={styles.splashContainer}>
        <ActivityIndicator size="large" color="#A49665" />
      </View>
    )
  }

  return null
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: '#005035',
    justifyContent: 'center',
    alignItems: 'center',
  },
})