import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/auth/AuthContext';
import { Colors } from '@/constants/colors';
import { useAdminPosts } from '@/hooks/useAdminPosts';
import type { RootStackParamList } from '@/navigation/types';
import { deletePost } from '@/services/posts';
import type { Post } from '@/types/post';

type TeacherPostManagementProps = NativeStackScreenProps<RootStackParamList, 'TeacherPostManagement'>;

function formatPostDate(date: string) {
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
    .format(new Date(date))
    .replace('.', '');
}

function PostRow({ deleting, onDelete, onEdit, post }: { deleting: boolean; onDelete: () => void; onEdit: () => void; post: Post }) {
  return (
    <View style={styles.postCard}>
      <View style={styles.postMeta}>
        <Text style={styles.author}>{post.author}</Text>
        <Text style={[styles.status, post.isPublished ? styles.publishedStatus : styles.draftStatus]}>{post.isPublished ? 'Publicado' : 'Rascunho'}</Text>
      </View>
      <Text style={styles.postTitle}>{post.title}</Text>
      <Text style={styles.date}>Atualizado em {formatPostDate(post.updatedAt)}</Text>
      <View style={styles.actions}>
        <Pressable accessibilityRole="button" onPress={onEdit} style={({ pressed }) => [styles.editButton, pressed && styles.pressed]}>
          <Text style={styles.editText}>Editar</Text>
        </Pressable>
        <Pressable accessibilityRole="button" disabled={deleting} onPress={onDelete} style={({ pressed }) => [styles.deleteButton, (pressed || deleting) && styles.pressed]}>
          <Text style={styles.deleteText}>{deleting ? 'Excluindo…' : 'Excluir'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

export function TeacherPostManagement({ navigation }: TeacherPostManagementProps) {
  const { session, signOut } = useAuth();
  const { error, loading, posts, refreshPosts } = useAdminPosts(session?.token);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useFocusEffect(useCallback(() => {
    void refreshPosts();
  }, [refreshPosts]));

  function handleSignOut() {
    signOut();
    navigation.popToTop();
  }

  function confirmDelete(post: Post) {
    Alert.alert('Excluir publicação?', `“${post.title}” será removida permanentemente.`, [
      { style: 'cancel', text: 'Cancelar' },
      {
        style: 'destructive',
        text: 'Excluir',
        onPress: async () => {
          if (!session) return;

          setDeletingId(post.id);
          try {
            await deletePost(post.id, session.token);
            await refreshPosts();
          } catch (deleteError) {
            Alert.alert('Não foi possível excluir', deleteError instanceof Error ? deleteError.message : 'Tente novamente.');
          } finally {
            setDeletingId(null);
          }
        },
      },
    ]);
  }

  if (!session) {
    return (
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.restrictedState}>
          <Text style={styles.restrictedTitle}>Acesso restrito</Text>
          <Text style={styles.stateText}>Entre com uma conta de professor para gerenciar as publicações.</Text>
          <Pressable accessibilityRole="button" onPress={() => navigation.replace('TeacherLogin')} style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
            <Text style={styles.primaryButtonText}>Ir para login</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable accessibilityLabel="Ir para a página inicial" accessibilityRole="button" onPress={() => navigation.popToTop()} style={({ pressed }) => [styles.brandButton, pressed && styles.pressed]}>
          <Text style={styles.brand}>Edublog</Text>
          <Text style={styles.headerSubtitle}>Área docente</Text>
        </Pressable>
        <View style={styles.headerActions}>
          <Pressable accessibilityRole="button" onPress={() => navigation.navigate('TeacherManagement')} style={({ pressed }) => [styles.teachersButton, pressed && styles.pressed]}>
            <Text style={styles.teachersButtonText}>Professores</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={() => navigation.navigate('StudentManagement')} style={({ pressed }) => [styles.studentsButton, pressed && styles.pressed]}>
            <Text style={styles.studentsButtonText}>Alunos</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={handleSignOut} style={({ pressed }) => [styles.signOutButton, pressed && styles.pressed]}>
            <Text style={styles.signOutText}>Sair</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.titleRow}>
          <View style={styles.titleCopy}>
            <Text style={styles.eyebrow}>GERENCIAMENTO</Text>
            <Text style={styles.title}>Suas publicações</Text>
          </View>
          <Pressable accessibilityRole="button" onPress={() => navigation.navigate('TeacherPostCreate')} style={({ pressed }) => [styles.newButton, pressed && styles.pressed]}>
            <Text style={styles.newButtonText}>+ Novo</Text>
          </Pressable>
        </View>
        <Text style={styles.description}>Edite ou exclua posts publicados e rascunhos.</Text>

        {loading ? (
          <View style={styles.stateContainer}>
            <ActivityIndicator color={Colors.app.primary} size="large" />
            <Text style={styles.stateText}>Carregando publicações…</Text>
          </View>
        ) : error ? (
          <View style={styles.stateContainer}>
            <Text style={styles.restrictedTitle}>Não foi possível carregar</Text>
            <Text style={styles.stateText}>{error}</Text>
            <Pressable accessibilityRole="button" onPress={refreshPosts} style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
              <Text style={styles.primaryButtonText}>Tentar novamente</Text>
            </Pressable>
          </View>
        ) : posts.length === 0 ? (
          <View style={styles.stateContainer}>
            <Text style={styles.restrictedTitle}>Nenhuma publicação ainda</Text>
            <Text style={styles.stateText}>Quando você criar conteúdos, eles aparecerão aqui.</Text>
          </View>
        ) : (
          <View style={styles.list}>
            {posts.map((post) => <PostRow deleting={deletingId === post.id} key={post.id} onDelete={() => confirmDelete(post)} onEdit={() => navigation.navigate('TeacherPostEditor', { post })} post={post} />)}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: Colors.app.background, flex: 1 },
  header: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, paddingTop: 12 },
  brand: { color: Colors.app.heading, fontSize: 23, fontWeight: '800', letterSpacing: -0.8 },
  brandButton: { paddingVertical: 4 },
  headerSubtitle: { color: Colors.app.body, fontSize: 12, marginTop: 2 },
  headerActions: { alignItems: 'center', flexDirection: 'row', gap: 8 },
  teachersButton: { borderColor: Colors.app.border, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 9 },
  teachersButtonText: { color: Colors.app.heading, fontSize: 12, fontWeight: '800' },
  studentsButton: { borderColor: Colors.app.border, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 9 },
  studentsButtonText: { color: Colors.app.heading, fontSize: 12, fontWeight: '800' },
  signOutButton: { borderColor: Colors.app.border, borderWidth: 1, paddingHorizontal: 13, paddingVertical: 9 },
  signOutText: { color: Colors.app.heading, fontSize: 12, fontWeight: '800' },
  content: { paddingBottom: 44, paddingHorizontal: 24, paddingTop: 42 },
  titleRow: { alignItems: 'flex-end', flexDirection: 'row', justifyContent: 'space-between' },
  titleCopy: { flex: 1 },
  eyebrow: { color: Colors.app.primary, fontSize: 11, fontWeight: '800', letterSpacing: 1.3 },
  title: { color: Colors.app.heading, fontSize: 34, fontWeight: '800', letterSpacing: -1.2, lineHeight: 41, marginTop: 11 },
  newButton: { backgroundColor: Colors.app.action, marginLeft: 16, paddingHorizontal: 13, paddingVertical: 10 },
  newButtonText: { color: Colors.app.actionText, fontSize: 13, fontWeight: '800' },
  description: { color: Colors.app.body, fontSize: 15, lineHeight: 23, marginTop: 11 },
  list: { marginTop: 30 },
  postCard: { backgroundColor: Colors.app.surface, marginBottom: 12, padding: 18 },
  postMeta: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  author: { color: Colors.app.author, flex: 1, fontSize: 13, fontWeight: '700', marginRight: 12 },
  status: { fontSize: 11, fontWeight: '800', paddingHorizontal: 8, paddingVertical: 5 },
  publishedStatus: { backgroundColor: Colors.app.primary, color: Colors.app.actionText },
  draftStatus: { backgroundColor: Colors.app.border, color: Colors.app.heading },
  postTitle: { color: Colors.app.heading, fontSize: 20, fontWeight: '800', letterSpacing: -0.35, lineHeight: 25, marginTop: 13 },
  date: { color: Colors.app.body, fontSize: 12, marginTop: 9 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 18 },
  editButton: { alignItems: 'center', borderColor: Colors.app.border, borderWidth: 1, flex: 1, minHeight: 42, justifyContent: 'center' },
  editText: { color: Colors.app.heading, fontSize: 13, fontWeight: '800' },
  deleteButton: { alignItems: 'center', backgroundColor: Colors.app.action, flex: 1, minHeight: 42, justifyContent: 'center' },
  deleteText: { color: Colors.app.actionText, fontSize: 13, fontWeight: '800' },
  stateContainer: { alignItems: 'center', paddingHorizontal: 20, paddingTop: 72 },
  restrictedState: { alignItems: 'center', flex: 1, justifyContent: 'center', paddingHorizontal: 32 },
  restrictedTitle: { color: Colors.app.heading, fontSize: 20, fontWeight: '800', textAlign: 'center' },
  stateText: { color: Colors.app.body, fontSize: 14, lineHeight: 21, marginTop: 10, textAlign: 'center' },
  primaryButton: { alignItems: 'center', backgroundColor: Colors.app.action, marginTop: 22, minHeight: 46, justifyContent: 'center', paddingHorizontal: 18 },
  primaryButtonText: { color: Colors.app.actionText, fontSize: 14, fontWeight: '800' },
  pressed: { opacity: 0.72 },
});
