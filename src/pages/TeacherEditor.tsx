import { useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/auth/AuthContext';
import { Colors } from '@/constants/colors';
import type { RootStackParamList } from '@/navigation/types';
import { createTeacher, updateTeacher } from '@/services/teachers';

type TeacherEditorProps = NativeStackScreenProps<RootStackParamList, 'TeacherEditor'>;

export function TeacherEditor({ navigation, route }: TeacherEditorProps) {
  const { session } = useAuth();
  const teacher = route.params.teacher;
  const isEditing = Boolean(teacher);
  const [email, setEmail] = useState(teacher?.email ?? '');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState(teacher?.name ?? '');
  const [password, setPassword] = useState('');

  async function handleSave() {
    const normalizedEmail = email.trim().toLowerCase();

    if (!session) {
      setError('Sua sessão expirou. Entre novamente para continuar.');
      return;
    }

    if (!name.trim() || !normalizedEmail) {
      setError('Preencha nome e e-mail antes de salvar.');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      setError('Informe um endereço de e-mail válido.');
      return;
    }

    if ((!isEditing && password.length < 6) || (isEditing && password.length > 0 && password.length < 6)) {
      setError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      if (teacher) {
        await updateTeacher(teacher.id, { email: normalizedEmail, name: name.trim(), ...(password ? { password } : {}) }, session.token);
      } else {
        await createTeacher({ email: normalizedEmail, name: name.trim(), password }, session.token);
      }
      navigation.goBack();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Não foi possível salvar o professor.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.select({ ios: 'padding', default: undefined })} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Pressable accessibilityRole="button" onPress={() => navigation.goBack()} style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
              <Text style={styles.backText}>← Voltar</Text>
            </Pressable>
            <Pressable accessibilityLabel="Ir para a página inicial" accessibilityRole="button" onPress={() => navigation.popToTop()} style={({ pressed }) => [styles.brandButton, pressed && styles.pressed]}>
              <Text style={styles.brand}>Edublog</Text>
            </Pressable>
          </View>

          <View style={styles.intro}>
            <Text style={styles.eyebrow}>DOCENTES</Text>
            <Text style={styles.title}>{isEditing ? 'Editar professor' : 'Novo professor'}</Text>
            <Text style={styles.description}>{isEditing ? 'Atualize os dados de acesso deste docente.' : 'Crie um acesso para outro professor.'}</Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Nome</Text>
            <TextInput autoCapitalize="words" onChangeText={setName} placeholder="Nome completo" placeholderTextColor={Colors.app.body} style={styles.input} value={name} />

            <Text style={[styles.label, styles.fieldSpacing]}>E-mail</Text>
            <TextInput autoCapitalize="none" autoComplete="email" autoCorrect={false} keyboardType="email-address" onChangeText={setEmail} placeholder="professor@edublog.com" placeholderTextColor={Colors.app.body} style={styles.input} textContentType="emailAddress" value={email} />

            <Text style={[styles.label, styles.fieldSpacing]}>{isEditing ? 'Nova senha (opcional)' : 'Senha'}</Text>
            <TextInput autoComplete="password" onChangeText={setPassword} placeholder={isEditing ? 'Mantenha em branco para não alterar' : 'Mínimo de 6 caracteres'} placeholderTextColor={Colors.app.body} secureTextEntry style={styles.input} textContentType="password" value={password} />

            {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}

            <Pressable accessibilityRole="button" disabled={isSubmitting} onPress={handleSave} style={({ pressed }) => [styles.saveButton, (pressed || isSubmitting) && styles.pressed]}>
              <Text style={styles.saveText}>{isSubmitting ? 'Salvando…' : isEditing ? 'Salvar alterações' : 'Cadastrar professor'}</Text>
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
  content: { paddingBottom: 42 },
  header: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, paddingTop: 12 },
  backButton: { paddingVertical: 8 },
  backText: { color: Colors.app.heading, fontSize: 14, fontWeight: '700' },
  brand: { color: Colors.app.heading, fontSize: 18, fontWeight: '800' },
  brandButton: { paddingVertical: 4 },
  intro: { paddingHorizontal: 24, paddingTop: 46 },
  eyebrow: { color: Colors.app.primary, fontSize: 11, fontWeight: '800', letterSpacing: 1.3 },
  title: { color: Colors.app.heading, fontSize: 34, fontWeight: '800', letterSpacing: -1.2, lineHeight: 41, marginTop: 11 },
  description: { color: Colors.app.body, fontSize: 15, lineHeight: 23, marginTop: 11 },
  form: { marginTop: 36, paddingHorizontal: 24 },
  label: { color: Colors.app.heading, fontSize: 14, fontWeight: '700', marginBottom: 9 },
  input: { backgroundColor: Colors.app.surface, borderColor: Colors.app.border, borderWidth: 1, color: Colors.app.heading, fontSize: 16, minHeight: 52, paddingHorizontal: 16 },
  fieldSpacing: { marginTop: 22 },
  error: { color: Colors.app.actionText, fontSize: 13, lineHeight: 19, marginTop: 18 },
  saveButton: { alignItems: 'center', backgroundColor: Colors.app.action, marginTop: 28, minHeight: 52, justifyContent: 'center' },
  saveText: { color: Colors.app.actionText, fontSize: 15, fontWeight: '800' },
  pressed: { opacity: 0.72 },
});
