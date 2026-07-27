import { useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/auth/AuthContext';
import { Colors } from '@/constants/colors';
import type { RootStackParamList } from '@/navigation/types';
import { createPost } from '@/services/posts';

type TeacherPostCreateProps = NativeStackScreenProps<RootStackParamList, 'TeacherPostCreate'>;

export function TeacherPostCreate({ navigation }: TeacherPostCreateProps) {
  const { session } = useAuth();
  const [author, setAuthor] = useState(session?.user.name ?? '');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [isPublished, setIsPublished] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [title, setTitle] = useState('');

  async function handleCreate() {
    if (!session) {
      setError('Sua sessão expirou. Entre novamente para continuar.');
      return;
    }

    if (!title.trim() || !content.trim() || !author.trim()) {
      setError('Preencha título, conteúdo e autor antes de publicar.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      await createPost({ author: author.trim(), content: content.trim(), isPublished, title: title.trim() }, session.token);
      navigation.goBack();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Não foi possível criar a publicação.');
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
            <Text style={styles.eyebrow}>ÁREA DOCENTE</Text>
            <Text style={styles.title}>Nova publicação</Text>
            <Text style={styles.description}>Escreva em Markdown para formatar seu conteúdo.</Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Título</Text>
            <TextInput accessibilityLabel="Título" onChangeText={setTitle} placeholder="Título da publicação" placeholderTextColor={Colors.app.body} style={styles.input} value={title} />

            <Text style={[styles.label, styles.fieldSpacing]}>Autor</Text>
            <TextInput accessibilityLabel="Autor" onChangeText={setAuthor} placeholder="Nome do autor" placeholderTextColor={Colors.app.body} style={styles.input} value={author} />

            <Text style={[styles.label, styles.fieldSpacing]}>Conteúdo</Text>
            <TextInput accessibilityLabel="Conteúdo em Markdown" multiline onChangeText={setContent} placeholder="Escreva o conteúdo em Markdown" placeholderTextColor={Colors.app.body} style={[styles.input, styles.contentInput]} textAlignVertical="top" value={content} />

            <View style={styles.publishRow}>
              <View style={styles.publishText}>
                <Text style={styles.label}>Publicar agora</Text>
                <Text style={styles.publishHint}>Desative para salvar como rascunho.</Text>
              </View>
              <Switch accessibilityLabel="Publicar agora" onValueChange={setIsPublished} thumbColor={Colors.app.actionText} trackColor={{ false: Colors.app.border, true: Colors.app.primary }} value={isPublished} />
            </View>

            {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}

            <Pressable accessibilityRole="button" disabled={isSubmitting} onPress={handleCreate} style={({ pressed }) => [styles.createButton, (pressed || isSubmitting) && styles.pressed]}>
              <Text style={styles.createText}>{isSubmitting ? 'Criando…' : isPublished ? 'Publicar postagem' : 'Salvar rascunho'}</Text>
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
  input: { backgroundColor: Colors.app.surface, borderColor: Colors.app.border, borderWidth: 1, color: Colors.app.heading, fontSize: 16, minHeight: 52, paddingHorizontal: 16, paddingVertical: 14 },
  fieldSpacing: { marginTop: 22 },
  contentInput: { minHeight: 190 },
  publishRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 26 },
  publishText: { flex: 1, marginRight: 16 },
  publishHint: { color: Colors.app.body, fontSize: 13, lineHeight: 19, marginTop: 2 },
  error: { color: Colors.app.actionText, fontSize: 13, lineHeight: 19, marginTop: 18 },
  createButton: { alignItems: 'center', backgroundColor: Colors.app.action, marginTop: 28, minHeight: 52, justifyContent: 'center' },
  createText: { color: Colors.app.actionText, fontSize: 15, fontWeight: '800' },
  pressed: { opacity: 0.72 },
});
