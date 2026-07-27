import { ActivityIndicator, FlatList, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/colors';
import type { Post } from '@/types/post';

import { PostCard } from './PostCard';

type PostListProps = {
  error: string | null;
  isSearching: boolean;
  loading: boolean;
  onRefresh: () => void;
  posts: Post[];
};

export function PostList({ error, isSearching, loading, onRefresh, posts }: PostListProps) {
  const emptyState = loading ? (
    <View style={styles.emptyState}>
      <ActivityIndicator color={Colors.app.primary} size="large" />
      <Text style={styles.emptyText}>Carregando publicações…</Text>
    </View>
  ) : error ? (
    <View style={styles.emptyState}>
      <Text style={styles.emptyTitle}>Algo deu errado</Text>
      <Text style={styles.emptyText}>{error}</Text>
      <Pressable onPress={onRefresh} style={styles.retryButton}>
        <Text style={styles.retryText}>Tentar novamente</Text>
      </Pressable>
    </View>
  ) : (
    <View style={styles.emptyState}>
      <Text style={styles.emptyTitle}>Nenhuma publicação encontrada</Text>
      <Text style={styles.emptyText}>Tente buscar por outro tema ou palavra-chave.</Text>
    </View>
  );

  return (
    <FlatList
      contentContainerStyle={styles.content}
      data={posts}
      keyExtractor={(post) => String(post.id)}
      keyboardShouldPersistTaps="handled"
      ListEmptyComponent={emptyState}
      ListHeaderComponent={<Text style={styles.heading}>{isSearching ? 'Resultados da busca' : 'Explorar Posts'}</Text>}
      refreshControl={<RefreshControl onRefresh={onRefresh} refreshing={loading && posts.length > 0} tintColor={Colors.app.primary} />}
      renderItem={({ item }) => <PostCard post={item} />}
    />
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 36, paddingHorizontal: 24, paddingTop: 28 },
  heading: { color: Colors.app.heading, fontSize: 17, fontWeight: '700', marginBottom: 14 },
  emptyState: { alignItems: 'center', paddingHorizontal: 30, paddingTop: 46 },
  emptyTitle: { color: Colors.app.emptyHeading, fontSize: 18, fontWeight: '800', textAlign: 'center' },
  emptyText: { color: Colors.app.body, fontSize: 14, lineHeight: 20, marginTop: 8, textAlign: 'center' },
  retryButton: { backgroundColor: Colors.app.primary, borderRadius: 10, marginTop: 18, paddingHorizontal: 16, paddingVertical: 11 },
  retryText: { color: Colors.app.actionText, fontSize: 14, fontWeight: '800' },
});
