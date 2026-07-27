import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { MarkdownContent } from '@/components/posts/MarkdownContent';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/colors';
import { usePost } from '@/hooks/usePost';
import type { RootStackParamList } from '@/navigation/types';

type PostDetailsProps = NativeStackScreenProps<RootStackParamList, 'PostDetails'>;

function formatPostDate(date: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date));
}

export function PostDetails({ navigation, route }: PostDetailsProps) {
  const { id } = route.params;
  const { error, loading, post, refreshPost } = usePost(id);

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" onPress={() => navigation.goBack()} style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
          <Text style={styles.backText}>←  Voltar</Text>
        </Pressable>
        <Pressable accessibilityLabel="Ir para a página inicial" accessibilityRole="button" onPress={() => navigation.popToTop()} style={({ pressed }) => [styles.brandButton, pressed && styles.pressed]}>
          <Text style={styles.brand}>Edublog</Text>
        </Pressable>
      </View>

      {loading ? (
        <View style={styles.stateContainer}>
          <ActivityIndicator color={Colors.app.primary} size="large" />
          <Text style={styles.stateText}>Carregando publicação…</Text>
        </View>
      ) : error ? (
        <View style={styles.stateContainer}>
          <Text style={styles.stateTitle}>Não foi possível abrir a publicação</Text>
          <Text style={styles.stateText}>{error}</Text>
          <Pressable onPress={refreshPost} style={({ pressed }) => [styles.retryButton, pressed && styles.pressed]}>
            <Text style={styles.retryText}>Tentar novamente</Text>
          </Pressable>
        </View>
      ) : post ? (
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.author}>{post.author}</Text>
          <Text style={styles.title}>{post.title}</Text>
          <Text style={styles.date}>Publicado em {formatPostDate(post.createdAt)}</Text>
          <View style={styles.divider} />
          <MarkdownContent content={post.content} />
        </ScrollView>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: Colors.app.background, flex: 1 },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  backButton: { paddingVertical: 8 },
  backText: { color: Colors.app.heading, fontSize: 14, fontWeight: '700' },
  brand: { color: Colors.app.heading, fontSize: 18, fontWeight: '800' },
  brandButton: { paddingVertical: 4 },
  content: { paddingBottom: 48, paddingHorizontal: 24, paddingTop: 24 },
  author: { color: Colors.app.primary, fontSize: 14, fontWeight: '800' },
  title: { color: Colors.app.heading, fontSize: 32, fontWeight: '800', letterSpacing: -1.1, lineHeight: 39, marginTop: 12 },
  date: { color: Colors.app.body, fontSize: 13, marginTop: 16 },
  divider: { backgroundColor: Colors.app.surface, height: 1, marginVertical: 28 },
  stateContainer: { alignItems: 'center', flex: 1, justifyContent: 'center', paddingHorizontal: 32 },
  stateTitle: { color: Colors.app.heading, fontSize: 20, fontWeight: '800', textAlign: 'center' },
  stateText: { color: Colors.app.body, fontSize: 14, lineHeight: 21, marginTop: 10, textAlign: 'center' },
  retryButton: { backgroundColor: Colors.app.action, marginTop: 20, paddingHorizontal: 18, paddingVertical: 12 },
  retryText: { color: Colors.app.actionText, fontSize: 14, fontWeight: '800' },
  pressed: { opacity: 0.72 },
});
