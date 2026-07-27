import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/auth/AuthContext';
import { Colors } from '@/constants/colors';
import { useTeachers } from '@/hooks/useTeachers';
import type { RootStackParamList } from '@/navigation/types';
import { deleteTeacher } from '@/services/teachers';
import type { Teacher } from '@/types/teacher';

type TeacherManagementProps = NativeStackScreenProps<RootStackParamList, 'TeacherManagement'>;

function TeacherRow({ deleting, onDelete, onEdit, teacher }: { deleting: boolean; onDelete: () => void; onEdit: () => void; teacher: Teacher }) {
  return (
    <View style={styles.teacherCard}>
      <Text style={styles.name}>{teacher.name}</Text>
      <Text style={styles.email}>{teacher.email}</Text>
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

export function TeacherManagement({ navigation }: TeacherManagementProps) {
  const { session } = useAuth();
  const { error, loading, refreshTeachers, teachers } = useTeachers(session?.token);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useFocusEffect(useCallback(() => {
    void refreshTeachers();
  }, [refreshTeachers]));

  function confirmDelete(teacher: Teacher) {
    Alert.alert('Excluir professor?', `“${teacher.name}” perderá o acesso à área docente.`, [
      { style: 'cancel', text: 'Cancelar' },
      {
        style: 'destructive',
        text: 'Excluir',
        onPress: async () => {
          if (!session) return;

          setDeletingId(teacher.id);
          try {
            await deleteTeacher(teacher.id, session.token);
            await refreshTeachers();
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
        <View style={styles.stateContainer}>
          <Text style={styles.stateTitle}>Acesso restrito</Text>
          <Text style={styles.stateText}>Entre como professor para gerenciar docentes.</Text>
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
        <Pressable accessibilityRole="button" onPress={() => navigation.goBack()} style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
          <Text style={styles.backText}>← Posts</Text>
        </Pressable>
        <Pressable accessibilityLabel="Ir para a página inicial" accessibilityRole="button" onPress={() => navigation.popToTop()} style={({ pressed }) => [styles.brandButton, pressed && styles.pressed]}>
          <Text style={styles.brand}>Edublog</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.titleRow}>
          <View style={styles.titleCopy}>
            <Text style={styles.eyebrow}>DOCENTES</Text>
            <Text style={styles.title}>Professores</Text>
          </View>
          <Pressable accessibilityRole="button" onPress={() => navigation.navigate('TeacherEditor', {})} style={({ pressed }) => [styles.newButton, pressed && styles.pressed]}>
            <Text style={styles.newButtonText}>+ Novo</Text>
          </Pressable>
        </View>
        <Text style={styles.description}>Cadastre e mantenha os acessos da equipe docente.</Text>

        {loading ? (
          <View style={styles.stateContainer}>
            <ActivityIndicator color={Colors.app.primary} size="large" />
            <Text style={styles.stateText}>Carregando professores…</Text>
          </View>
        ) : error ? (
          <View style={styles.stateContainer}>
            <Text style={styles.stateTitle}>Não foi possível carregar</Text>
            <Text style={styles.stateText}>{error}</Text>
            <Pressable accessibilityRole="button" onPress={refreshTeachers} style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
              <Text style={styles.primaryButtonText}>Tentar novamente</Text>
            </Pressable>
          </View>
        ) : teachers.length === 0 ? (
          <View style={styles.stateContainer}>
            <Text style={styles.stateTitle}>Nenhum professor cadastrado</Text>
            <Text style={styles.stateText}>Use “Novo” para adicionar o primeiro docente.</Text>
          </View>
        ) : (
          <View style={styles.list}>
            {teachers.map((teacher) => <TeacherRow deleting={deletingId === teacher.id} key={teacher.id} onDelete={() => confirmDelete(teacher)} onEdit={() => navigation.navigate('TeacherEditor', { teacher })} teacher={teacher} />)}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: Colors.app.background, flex: 1 },
  header: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, paddingTop: 12 },
  backButton: { paddingVertical: 8 },
  backText: { color: Colors.app.heading, fontSize: 14, fontWeight: '700' },
  brand: { color: Colors.app.heading, fontSize: 18, fontWeight: '800' },
  brandButton: { paddingVertical: 4 },
  content: { paddingBottom: 44, paddingHorizontal: 24, paddingTop: 42 },
  titleRow: { alignItems: 'flex-end', flexDirection: 'row', justifyContent: 'space-between' },
  titleCopy: { flex: 1 },
  eyebrow: { color: Colors.app.primary, fontSize: 11, fontWeight: '800', letterSpacing: 1.3 },
  title: { color: Colors.app.heading, fontSize: 34, fontWeight: '800', letterSpacing: -1.2, lineHeight: 41, marginTop: 11 },
  newButton: { backgroundColor: Colors.app.action, marginLeft: 16, paddingHorizontal: 13, paddingVertical: 10 },
  newButtonText: { color: Colors.app.actionText, fontSize: 13, fontWeight: '800' },
  description: { color: Colors.app.body, fontSize: 15, lineHeight: 23, marginTop: 11 },
  list: { marginTop: 30 },
  teacherCard: { backgroundColor: Colors.app.surface, marginBottom: 12, padding: 18 },
  name: { color: Colors.app.heading, fontSize: 19, fontWeight: '800', letterSpacing: -0.25 },
  email: { color: Colors.app.body, fontSize: 13, marginTop: 6 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 18 },
  editButton: { alignItems: 'center', borderColor: Colors.app.border, borderWidth: 1, flex: 1, minHeight: 42, justifyContent: 'center' },
  editText: { color: Colors.app.heading, fontSize: 13, fontWeight: '800' },
  deleteButton: { alignItems: 'center', backgroundColor: Colors.app.action, flex: 1, minHeight: 42, justifyContent: 'center' },
  deleteText: { color: Colors.app.actionText, fontSize: 13, fontWeight: '800' },
  stateContainer: { alignItems: 'center', paddingHorizontal: 20, paddingTop: 72 },
  stateTitle: { color: Colors.app.heading, fontSize: 20, fontWeight: '800', textAlign: 'center' },
  stateText: { color: Colors.app.body, fontSize: 14, lineHeight: 21, marginTop: 10, textAlign: 'center' },
  primaryButton: { alignItems: 'center', backgroundColor: Colors.app.action, marginTop: 22, minHeight: 46, justifyContent: 'center', paddingHorizontal: 18 },
  primaryButtonText: { color: Colors.app.actionText, fontSize: 14, fontWeight: '800' },
  pressed: { opacity: 0.72 },
});
