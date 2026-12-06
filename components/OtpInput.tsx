import { useCallback, useEffect, useRef, useState } from 'react'
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import {
  NINER_GREEN,
  GOLD,
  WHITE,
  INPUT_BG,
  INPUT_BORDER,
  SURFACE,
  FOCUS_RING,
  ERROR,
  fontScale,
  spacing,
  borderRadius,
  touchTarget,
} from '../lib/theme'

type OtpInputProps = {
  value: string
  onChange: (code: string) => void
  onComplete?: (code: string) => void
  error?: string | null
  disabled?: boolean
  length?: number
}

const DEFAULT_LENGTH = 6

export const OtpInput = ({
  value,
  onChange,
  onComplete,
  error,
  disabled = false,
  length = DEFAULT_LENGTH,
}: OtpInputProps) => {
  const inputsRef = useRef<(any)[]>([])
  const [focusedIndex, setFocusedIndex] = useState(0)
  const [hasError, setHasError] = useState(Boolean(error))

  useEffect(() => {
    setHasError(Boolean(error))
  }, [error])

  // Auto-submit hint when all digits are filled and no error
  useEffect(() => {
    if (value.length === length && !hasError && onComplete) {
      onComplete(value)
    }
  }, [value, length, hasError, onComplete])

  const handleChange = useCallback(
    (text: string, index: number) => {
      if (disabled) return
      const digit = text.replace(/\D/g, '').slice(0, 1)
      const next = value.split('')
      next[index] = digit
      const nextCode = next.join('')
      onChange(nextCode)

      if (digit && index < length - 1) {
        inputsRef.current[index + 1]?.focus()
        setFocusedIndex(index + 1)
      } else if (!digit && index > 0) {
        inputsRef.current[index - 1]?.focus()
        setFocusedIndex(index - 1)
      } else if (digit && index === length - 1) {
        setFocusedIndex(index)
      }
    },
    [value, length, disabled, onChange]
  )

  const boxStyle = (index: number) => {
    const isFocused = focusedIndex === index
    return {
      ...styles.box,
      backgroundColor: disabled ? 'rgba(255,255,255,0.08)' : INPUT_BG,
      borderColor: hasError
        ? ERROR
        : isFocused
        ? FOCUS_RING
        : INPUT_BORDER,
      borderWidth: hasError || isFocused ? 2 : 1,
    }
  }

  return (
    <View style={styles.container} accessible={false}>
      {Array.from({ length }).map((_, i) => {
        const char = value[i] || ''
        const isFocused = focusedIndex === i
        return (
          <TouchableOpacity
            key={i}
            style={styles.pressable}
            onPress={() => {
              inputsRef.current[i]?.focus()
              setFocusedIndex(i)
            }}
            disabled={disabled}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            accessibilityLabel={`Digit ${i + 1}`}
            accessibilityValue={{ text: char || 'empty' }}
            accessibilityRole="text"
          >
            <TextInput
              {...{
                ref: (el: any) => {
                  inputsRef.current[i] = el
                },
                style: [inputStyle(boxStyle(i)), isFocused && styles.focused],
                value: char,
                onChangeText: (t: string) => handleChange(t, i),
                onFocus: () => setFocusedIndex(i),
                maxLength: 1,
                keyboardType: "numeric",
                textAlign: "center",
                autoCapitalize: "none",
                autoComplete: "off",
                autoCorrect: false,
                disabled,
                underlineColorAndroid: "transparent",
                selectionColor: NINER_GREEN,
                returnKeyType: "done",
                blurOnSubmit: false,
              } as any}
            />
            <Text
              style={[
                styles.digit,
                isFocused && styles.focusedDigit,
                char && styles.filled,
              ]}
            >
              {char || ' '}
            </Text>
          </TouchableOpacity>
        )
      })}
      {error && (
        <Text style={styles.errorText}>{error}</Text>
      )}
    </View>
  )
}

const inputStyle = (base: any) => base

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  pressable: {
    width: touchTarget,
    height: touchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: borderRadius.md,
    backgroundColor: 'transparent',
  },
  box: {
    width: touchTarget,
    height: touchTarget,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: INPUT_BORDER,
    color: WHITE,
    fontSize: fontScale.xl,
    fontWeight: '700',
    textAlign: 'center',
    backgroundColor: INPUT_BG,
  },
  focused: {
    borderColor: FOCUS_RING,
    borderWidth: 2,
    backgroundColor: SURFACE,
  },
  digit: {
    color: WHITE,
    fontSize: fontScale.xl,
    fontWeight: '700',
  },
  focusedDigit: {
    color: GOLD,
  },
  filled: {
    color: WHITE,
  },
  errorText: {
    color: ERROR,
    fontSize: fontScale.sm,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
})