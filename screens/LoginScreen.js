import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormField from '../components/FormField';
import { colors, radius, spacing, typography } from '../constants/theme';

export default function LoginScreen() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = () => {
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.brand}>MultiRole</Text>
            <Text style={styles.tagline}>
              Organize every role. See what is due today.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>{isSignUp ? 'Create account' : 'Welcome back'}</Text>
            <Text style={styles.cardSub}>
              {isSignUp
                ? 'Sign up with email to get started.'
                : 'Log in to continue to your dashboard.'}
            </Text>

            <FormField
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@university.edu"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <FormField
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              secureTextEntry
              autoCapitalize="none"
            />

            <Pressable
              onPress={submit}
              style={({ pressed }) => [styles.primaryBtn, pressed && styles.primaryPressed]}
            >
              <Text style={styles.primaryText}>{isSignUp ? 'Sign Up' : 'Log In'}</Text>
            </Pressable>

            <Pressable onPress={() => setIsSignUp((v) => !v)} style={styles.switchWrap}>
              <Text style={styles.switchText}>
                {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
                <Text style={styles.switchLink}>{isSignUp ? 'Log In' : 'Sign Up'}</Text>
              </Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  container: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    justifyContent: 'center',
  },
  header: {
    marginBottom: spacing.xxl,
  },
  brand: {
    ...typography.title,
    marginBottom: 8,
  },
  tagline: {
    ...typography.caption,
    fontSize: 15,
    lineHeight: 22,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
  },
  cardTitle: {
    ...typography.h1,
    marginBottom: 6,
  },
  cardSub: {
    ...typography.caption,
    marginBottom: spacing.xl,
  },
  primaryBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  primaryPressed: {
    opacity: 0.9,
  },
  primaryText: {
    ...typography.button,
  },
  switchWrap: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  switchText: {
    ...typography.caption,
  },
  switchLink: {
    color: colors.primary,
    fontWeight: '600',
  },
});
