import React, { useCallback, useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from 'react-native'
import { useRouter } from 'expo-router'
import * as Linking from 'expo-linking'
import { useSupabase } from '../lib/supabase-context'
import { useAuthStore } from '../lib/auth-store'
import {
  NINER_GREEN,
  DEEP_GREEN_DARK,
  GOLD,
  WHITE,
  SOFT_GRAY,
  ERROR,
  ERROR_LIGHT,
  fontScale,
  spacing,
  borderRadius,
  touchTarget,
} from '../lib/theme'
import {
  emailSchema,
  passwordSchema,
  normalizeEmail,
  isAllowedDomain,
  parseAuthError,
} from '../lib/auth'

type Mode = 'email' | 'password'

const DEV_BYPASS_EMAIL = 'dev@charlotte.edu'

export default function LoginScreen() {
  const router = useRouter()
  const { supabase } = useSupabase()
  const { setUser, setGuest, setHydrated } = useAuthStore()

  // -------------------------------------------------------------------------
  // State
  // -------------------------------------------------------------------------
  const [mode, setMode] = useState<Mode>('email')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [emailError, setEmailError] = useState<string | null>(null)
  const [passwordError, setPasswordError] = useState<string | null>(null)

  const normalizedEmail = normalizeEmail(email)

  // -------------------------------------------------------------------------
  // Error helpers
  // -------------------------------------------------------------------------
  const clearError = useCallback(() => {
    setError(null)
    setEmailError(null)
    setPasswordError(null)
  }, [])

  const setFieldError = useCallback((field: 'email' | 'password', msg: string) => {
    setError(msg)
    if (field === 'email') setEmailError(msg)
    else if (field === 'password') setPasswordError(msg)
  }, [])

  // -------------------------------------------------------------------------
  // Auth actions
  // -------------------------------------------------------------------------

  const validateEmailField = useCallback(() => {
    const result = emailSchema.safeParse(normalizedEmail)
    if (!result.success) {
      const msg = result.error.issues[0]?.message || 'Invalid email'
      setEmailError(msg)
      setError(msg)
      return false
    }
    setEmailError(null)
    setError(null)
    return true
  }, [normalizedEmail])

  const signInWithEmail = useCallback(async () => {
    clearError()
    if (!validateEmailField()) return

    setIsLoading(true)
    try {
      // Dev bypass: special email skips Supabase entirely
      if (__DEV__ && normalizedEmail === DEV_BYPASS_EMAIL) {
        setUser({ id: 'dev-user', email: normalizedEmail })
        setHydrated()
        router.replace('/(tabs)/map')
        return
      }

      const { error: signInError } = await supabase.auth.signInWithOtp({
        email: normalizedEmail,
        options: {
          emailRedirectTo: Linking.createURL('/login'),
        },
      })
      if (signInError) throw signInError

      // signInWithOtp sends a magic link; in dev mode we proceed immediately.
      // Remove this shortcut before production and require OTP verification.
      if (__DEV__) {
        setUser({ id: normalizedEmail, email: normalizedEmail })
        setHydrated()
        router.replace('/(tabs)/map')
        return
      }

      setError('Check your email (@charlotte.edu) for a sign-in link.')
    } catch (err: any) {
      setFieldError('email', parseAuthError(err))
    } finally {
      setIsLoading(false)
    }
  }, [normalizedEmail, validateEmailField, clearError, setFieldError, router, setUser, setHydrated])

  const signInWithPassword = useCallback(async () => {
    clearError()
    const emailResult = emailSchema.safeParse(normalizedEmail)
    if (!emailResult.success) {
      setFieldError('email', emailResult.error.issues[0]?.message || 'Invalid email')
      return
    }
    const pwResult = passwordSchema.safeParse(password)
    if (!pwResult.success) {
      setFieldError('password', pwResult.error.issues[0]?.message || 'Invalid password')
      return
    }

    setIsLoading(true)
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      })
      if (signInError) throw signInError
      setUser({ id: normalizedEmail, email: normalizedEmail })
      setHydrated()
      router.replace('/(tabs)/map')
    } catch (err: any) {
      setFieldError('password', parseAuthError(err))
    } finally {
      setIsLoading(false)
    }
  }, [normalizedEmail, password, clearError, setFieldError, router, setUser, setHydrated, supabase])

  const continueAsGuest = useCallback(() => {
    setGuest()
    setHydrated()
    router.replace('/(tabs)/map')
  }, [setGuest, setHydrated, router])

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------

  const isEmailMode = mode === 'email'
  const isPasswordMode = mode === 'password'

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic"
    >
      <View style={styles.header}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.brand}>Niner Navigation</Text>
        <Text style={styles.divider}>UNC Charlotte • Campus Navigation</Text>
      </View>

      {error && (
        <View style={[styles.errorBanner, { backgroundColor: ERROR_LIGHT }]}>
          <Text style={styles.errorBannerText}>{error}</Text>
          <TouchableOpacity
            style={styles.errorDismiss}
            onPress={clearError}
            accessibilityLabel="Dismiss error"
          >
            <Text style={styles.errorDismissText}>×</Text>
          </TouchableOpacity>
        </View>
      )}

      {isEmailMode && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sign in to your Niner account</Text>
          <Text style={styles.cardSubtitle}>
            Enter your UNC Charlotte email to sign in.
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email address</Text>
            <TextInput
              style={[styles.input, emailError && styles.inputError]}
              placeholder="student@charlotte.edu"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect={false}
              spellCheck={false}
              onBlur={validateEmailField}
              returnKeyType="next"
            />
            {emailError && <Text style={styles.inputErrorText}>{emailError}</Text>}
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, isLoading && styles.buttonDisabled]}
            disabled={isLoading || !isAllowedDomain(normalizedEmail)}
            onPress={signInWithEmail}
            accessibilityLabel="Sign in with email"
          >
            {isLoading ? (
              <View style={styles.buttonLoaderRow}>
                <ActivityIndicator size="small" color={DEEP_GREEN_DARK} />
                <Text style={styles.buttonText}>Signing in&hellip;</Text>
              </View>
            ) : (
              <Text style={styles.buttonText}>Sign In</Text>
            )}
          </TouchableOpacity>

          {!isLoading && (
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => setMode('password')}
              accessibilityLabel="Log in with password instead"
            >
              <Text style={styles.secondaryButtonText}>Log in with password instead</Text>
            </TouchableOpacity>
          )}

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or</Text>
            <View style={styles.dividerLine} />
          </View>

          <TouchableOpacity
            style={styles.guestButton}
            onPress={continueAsGuest}
            accessibilityLabel="Continue as campus visitor (guest)"
          >
            <Text style={styles.guestButtonText}>Continue as Guest</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.link} onPress={() => setMode('password')}>
            <Text style={styles.linkText}>Create Account</Text>
          </TouchableOpacity>
        </View>
      )}

      {isPasswordMode && (
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setMode('email')}
            accessibilityLabel="Back to email login"
          >
            <Text style={styles.backButtonText}>{'<'} Back</Text>
          </TouchableOpacity>

          <Text style={styles.cardTitle}>Log in with Password</Text>
          <Text style={styles.cardSubtitle}>
            Enter your UNC Charlotte email and password.
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email address</Text>
            <TextInput
              style={[styles.input, emailError && styles.inputError]}
              placeholder="student@charlotte.edu"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect={false}
              spellCheck={false}
            />
            {emailError && <Text style={styles.inputErrorText}>{emailError}</Text>}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              style={[styles.input, passwordError && styles.inputError]}
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoComplete="current-password"
              autoCorrect={false}
              spellCheck={false}
              returnKeyType="done"
            />
            {passwordError && <Text style={styles.inputErrorText}>{passwordError}</Text>}
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, isLoading && styles.buttonDisabled]}
            disabled={isLoading}
            onPress={signInWithPassword}
            accessibilityLabel="Log in with password"
          >
            {isLoading ? (
              <View style={styles.buttonLoaderRow}>
                <ActivityIndicator size="small" color={DEEP_GREEN_DARK} />
                <Text style={styles.buttonText}>Signing in&hellip;</Text>
              </View>
            ) : (
              <Text style={styles.buttonText}>Log In</Text>
            )}
          </TouchableOpacity>

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or</Text>
            <View style={styles.dividerLine} />
          </View>

          <TouchableOpacity
            style={styles.guestButton}
            onPress={continueAsGuest}
            accessibilityLabel="Continue as campus visitor (guest)"
          >
            <Text style={styles.guestButtonText}>Continue as Guest</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.link} onPress={() => setMode('email')}>
            <Text style={styles.linkText}>Use email sign-in instead</Text>
          </TouchableOpacity>
        </View>
      )}

      {__DEV__ && (
        <View style={styles.devNote}>
          <Text style={styles.devNoteText}>
            Dev tip: use <Text style={styles.devCode}>dev@charlotte.edu</Text> to skip Supabase and sign in instantly.
          </Text>
        </View>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: NINER_GREEN,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    gap: spacing.lg,
    minHeight: '100%',
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: fontScale.xxl,
    fontWeight: '800',
    color: WHITE,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  brand: {
    fontSize: fontScale.lg,
    fontWeight: '700',
    color: GOLD,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  divider: {
    fontSize: fontScale.xs,
    color: SOFT_GRAY,
    marginTop: spacing.xs,
    textAlign: 'center',
    opacity: 0.8,
  },

  card: {
    backgroundColor: WHITE,
    borderRadius: borderRadius.xl,
    padding: spacing.xxl,
    width: '100%',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: fontScale.xl,
    fontWeight: '800',
    color: '#1A1A1A',
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  cardSubtitle: {
    fontSize: fontScale.md,
    color: '#555555',
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: fontScale.md + 4,
  },

  inputGroup: {
    width: '100%',
    marginBottom: spacing.lg,
    alignItems: 'flex-start',
  },
  inputLabel: {
    fontSize: fontScale.sm,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: spacing.xs,
  },
  input: {
    width: '100%',
    height: touchTarget,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    borderColor: 'rgba(255, 255, 255, 0.35)',
    borderWidth: 1,
    borderRadius: borderRadius.md,
    color: '#1A1A1A',
    fontSize: fontScale.md,
    paddingHorizontal: spacing.md,
    textAlignVertical: 'center',
  },
  inputError: {
    borderColor: ERROR,
  },
  inputErrorText: {
    fontSize: fontScale.xs,
    color: ERROR,
    marginTop: spacing.xs,
    marginLeft: spacing.xs,
  },

  primaryButton: {
    width: '100%',
    height: touchTarget,
    backgroundColor: NINER_GREEN,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  buttonDisabled: {
    backgroundColor: '#888888',
    opacity: 0.6,
  },
  buttonText: {
    color: WHITE,
    fontSize: fontScale.md,
    fontWeight: '700',
  },
  buttonLoaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },

  secondaryButton: {
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: fontScale.sm,
    color: NINER_GREEN,
    fontWeight: '600',
  },

  guestButton: {
    width: '100%',
    height: touchTarget,
    backgroundColor: 'transparent',
    borderColor: GOLD,
    borderWidth: 1.5,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  guestButtonText: {
    fontSize: fontScale.md,
    fontWeight: '700',
    color: NINER_GREEN,
  },

  link: {
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  linkText: {
    fontSize: fontScale.sm,
    color: GOLD,
    fontWeight: '600',
  },

  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.md,
  },
  backButtonText: {
    fontSize: fontScale.md,
    fontWeight: '600',
    color: NINER_GREEN,
  },

  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    marginVertical: spacing.lg,
    width: '100%',
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#DDDDDD',
  },
  dividerText: {
    fontSize: fontScale.sm,
    color: '#999999',
    fontWeight: '600',
  },

  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: ERROR_LIGHT,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
    width: '100%',
  },
  errorBannerText: {
    color: ERROR,
    fontSize: fontScale.sm,
    fontWeight: '600',
    flex: 1,
    marginRight: spacing.sm,
  },
  errorDismiss: {
    padding: spacing.xs,
  },
  errorDismissText: {
    color: ERROR,
    fontSize: fontScale.sm,
    fontWeight: '700',
  },

  devNote: {
    marginTop: spacing.xxl,
    alignItems: 'center',
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
    width: '100%',
  },
  devNoteText: {
    fontSize: fontScale.xs,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
  },
  devCode: {
    color: GOLD,
    fontWeight: '700',
  },
})
