import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/auth/AuthContext';
import { Colors } from '@/constants/colors';
import type { RootStackParamList } from '@/navigation/types';

type TeacherLoginProps = NativeStackScreenProps<RootStackParamList, 'TeacherLogin'>;

export function TeacherLogin({ navigation }: TeacherLoginProps) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleLogin() {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      setError('Informe seu e-mail e sua senha para continuar.');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      setError('Informe um endereço de e-mail válido.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      await signIn({ email: normalizedEmail, password });
      navigation.replace('TeacherPostManagement');
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'Não foi possível entrar. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.select({ ios: 'padding', default: undefined })} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Pressable accessibilityLabel="Voltar para publicações" accessibilityRole="button" onPress={() => navigation.goBack()} style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
              <Text style={styles.backText}>← Voltar</Text>
            </Pressable>
            <Pressable accessibilityLabel="Ir para a página inicial" accessibilityRole="button" onPress={() => navigation.popToTop()} style={({ pressed }) => [styles.brandButton, pressed && styles.pressed]}>
              <Text style={styles.brand}>Edublog</Text>
            </Pressable>
          </View>

          <View style={styles.intro}>
            <Text style={styles.eyebrow}>ÁREA DOCENTE</Text>
            <Text style={styles.title}>Login do docente</Text>
            <Text style={styles.description}>Entre com suas credenciais para gerenciar postagens.</Text>
          </View>

          <View style={styles.form}>
            <View>
              <Text style={styles.label}>E-mail</Text>
              <TextInput
                accessibilityLabel="E-mail"
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect={false}
                keyboardType="email-address"
                onChangeText={setEmail}
                placeholder="professor@edublog.com"
                placeholderTextColor={Colors.app.body}
                style={styles.input}
                textContentType="emailAddress"
                value={email}
              />
            </View>

            <View style={styles.fieldSpacing}>
              <Text style={styles.label}>Senha</Text>
              <TextInput
                accessibilityLabel="Senha"
                autoComplete="password"
                onChangeText={setPassword}
                onSubmitEditing={handleLogin}
                placeholder="Sua senha"
                placeholderTextColor={Colors.app.body}
                secureTextEntry
                style={styles.input}
                textContentType="password"
                value={password}
              />
            </View>

            {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
            <Pressable
              accessibilityRole="button"
              disabled={isSubmitting}
              onPress={handleLogin}
              style={({ pressed }) => [styles.submitButton, (pressed || isSubmitting) && styles.pressed]}>
              <Text style={styles.submitText}>{isSubmitting ? 'Entrando…' : 'Entrar'}</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: Colors.app.background, flex: 1 },
  flex: { flex: 1 },
  content: { flexGrow: 1, paddingBottom: 40 },
  header: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, paddingTop: 12 },
  backButton: { paddingVertical: 8 },
  backText: { color: Colors.app.heading, fontSize: 14, fontWeight: '700' },
  brand: { color: Colors.app.heading, fontSize: 18, fontWeight: '800' },
  brandButton: { paddingVertical: 4 },
  intro: { paddingHorizontal: 24, paddingTop: 58 },
  eyebrow: { color: Colors.app.primary, fontSize: 11, fontWeight: '800', letterSpacing: 1.3 },
  title: { color: Colors.app.heading, fontSize: 34, fontWeight: '800', letterSpacing: -1.2, lineHeight: 41, marginTop: 12 },
  description: { color: Colors.app.body, fontSize: 15, lineHeight: 23, marginTop: 14 },
  form: { marginTop: 42, paddingHorizontal: 24 },
  label: { color: Colors.app.heading, fontSize: 14, fontWeight: '700', marginBottom: 9 },
  input: { backgroundColor: Colors.app.surface, borderColor: Colors.app.border, borderWidth: 1, color: Colors.app.heading, fontSize: 16, minHeight: 52, paddingHorizontal: 16 },
  fieldSpacing: { marginTop: 22 },
  error: { color: Colors.app.actionText, fontSize: 13, lineHeight: 19, marginTop: 16 },
  submitButton: { alignItems: 'center', backgroundColor: Colors.app.action, marginTop: 26, minHeight: 52, justifyContent: 'center', paddingHorizontal: 20 },
  submitText: { color: Colors.app.actionText, fontSize: 15, fontWeight: '800' },
  pressed: { opacity: 0.72 },
});
