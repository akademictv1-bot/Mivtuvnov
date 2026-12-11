import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ColorTokens, radius, spacing } from '@mivtuvnov/shared';
import { useThemedStyles } from '../theme/ThemeProvider';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'cta' | 'outline';
  disabled?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
};

export default function Button({ title, onPress, variant = 'primary', disabled, icon }: Props) {
  const { styles, colors } = useThemedStyles(makeStyles);
  const bg = variant === 'cta' ? colors.cta : variant === 'primary' ? colors.primary : 'transparent';
  const fg = variant === 'cta' ? colors.ctaText : variant === 'primary' ? '#FFFFFF' : colors.primary;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: bg, opacity: disabled ? 0.4 : pressed ? 0.85 : 1 },
        variant === 'outline' && styles.outline,
        variant === 'cta' && styles.shadow,
      ]}
    >
      {icon && <Ionicons name={icon} size={22} color={fg} />}
      <Text style={[styles.text, { color: fg }]}>{title}</Text>
    </Pressable>
  );
}

const makeStyles = (c: ColorTokens) =>
  StyleSheet.create({
    base: { minHeight: 56, borderRadius: radius.pill, paddingHorizontal: spacing.xl, flexDirection: 'row', gap: spacing.sm, alignItems: 'center', justifyContent: 'center' },
    outline: { borderWidth: 1.5, borderColor: c.primary },
    shadow: { elevation: 3, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
    text: { fontSize: 18, fontWeight: '700' },
  });
